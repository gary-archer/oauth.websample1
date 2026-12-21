import {ClaimsPrincipal} from '../../middleware/claims/claimsPrincipal.js';
import {ClientError} from '../../middleware/errors/clientError.js';
import {ErrorCodes} from '../../middleware/errors/errorCodes.js';
import type {Company} from '../entities/company.js';
import type {CompanyTransactions} from '../entities/companyTransactions.js';
import {CompanyRepository} from '../repositories/companyRepository.js';

/*
 * Our service layer class applies logic before returning data
 */
export class CompanyService {

    private readonly repository: CompanyRepository;

    // eslint-disable-next-line no-unused-private-class-members
    private readonly claims: ClaimsPrincipal;

    public constructor(repository: CompanyRepository, claims: ClaimsPrincipal) {
        this.repository = repository;
        this.claims = claims;
    }

    /*
     * Return the list of companies
     */
    public async getCompanyList(): Promise<Company[]> {
        return await this.repository.getCompanyList();
    }

    /*
     * Return the transaction details for a company
     */
    public async getCompanyTransactions(id: number): Promise<CompanyTransactions> {

        // Forward to the repository class
        const data = await this.repository.getCompanyTransactions(id);

        // If the data is not found we return an unauthorized response
        if (!data) {
            throw this.unauthorizedError(id);
        }

        return data;
    }

    /*
     * Return a 404 error if a company is requested that is not valid for the user
     */
    private unauthorizedError(companyId: number): ClientError {

        return new ClientError(
            404,
            ErrorCodes.companyNotFound,
            `Company ${companyId} was not found for this user`);
    }
}
