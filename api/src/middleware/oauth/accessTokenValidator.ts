import type {Request} from 'express';
import {type JWTVerifyOptions, jwtVerify} from 'jose';
import type {OAuthConfiguration} from '../../configuration/oauthConfiguration.js';
import {ClaimsPrincipal} from '../claims/claimsPrincipal.js';
import {ErrorFactory} from '../errors/errorFactory.js';
import {JwksRetriever} from './jwksRetriever.js';

/*
 * The entry point for OAuth related operations
 */
export class AccessTokenValidator {

    private readonly configuration: OAuthConfiguration;
    private readonly jwksRetriever: JwksRetriever;

    public constructor(configuration: OAuthConfiguration, jwksRetriever: JwksRetriever) {
        this.configuration = configuration;
        this.jwksRetriever = jwksRetriever;
    }

    /*
     * Perform standard JWT validation
     */
    public async execute(request: Request): Promise<ClaimsPrincipal> {

        try {

            // Read the JWT from the HTTP header
            const accessToken = this.readAccessToken(request);
            if (!accessToken) {
                throw ErrorFactory.fromMissingTokenError();
            }

            // Verify the expected algorithm, issuer and audience
            const options = {
                algorithms: [this.configuration.algorithm],
                issuer: this.configuration.issuer,
                audience: this.configuration.audience,
            } as JWTVerifyOptions;

            const result = await jwtVerify(accessToken, this.jwksRetriever.getRemoteJWKSet(), options);

            // The sample API requires the same scope for all endpoints, and it is enforced here
            const scopes = this.getClaim(result.payload.scope, 'scope').split(' ');
            if (!scopes.includes(this.configuration.scope)) {
                throw ErrorFactory.fromInsufficientScopeError();
            }

            // Read claims into a claims principal object
            const subject = this.getClaim(result.payload.sub, 'sub');
            return new ClaimsPrincipal(subject);

        } catch (e: any) {

            // Backend errors return a 500 status
            if (e?.cause?.code || e.code === 'ERR_JOSE_GENERIC') {
                throw ErrorFactory.fromJwksDownloadError(e, this.configuration.jwksEndpoint);
            }

            // Otherwise return a 401 error, such as when a JWT with an invalid 'kid' value is supplied
            throw ErrorFactory.fromTokenValidationError(e);
        }
    }

    /*
     * Try to read the token from the authorization header
     */
    private readAccessToken(request: Request): string | null {

        const authorizationHeader = request.header('authorization');
        if (authorizationHeader) {
            const parts = authorizationHeader.split(' ');
            if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
                return parts[1];
            }
        }

        return null;
    }

    /*
     * Sanity checks when receiving claims to avoid failing later with a cryptic error
     */
    private getClaim(claim: any, name: string): string {

        if (!claim) {
            throw ErrorFactory.fromMissingClaim(name);
        }

        return claim;
    }
}
