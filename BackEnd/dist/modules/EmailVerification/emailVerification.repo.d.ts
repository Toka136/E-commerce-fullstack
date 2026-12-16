export declare const createEmailVerification: (userId: string, tokenHash: string) => Promise<{
    userId: string;
    tokenHash: string;
    expiresAt: Date;
}>;
export declare const findVerificationToken: (tokenHash: string) => Promise<{
    userId: string;
    tokenHash: string;
    expiresAt: Date;
} | null>;
//# sourceMappingURL=emailVerification.repo.d.ts.map