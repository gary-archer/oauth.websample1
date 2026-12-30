/*
 * The simple claims object for the initial code sample
 */
export class ClaimsPrincipal {

    private subject: string;


    public constructor(subject: string) {
        this.subject = subject;
    }

    public getSubject(): string {
        return this.subject;
    }
}
