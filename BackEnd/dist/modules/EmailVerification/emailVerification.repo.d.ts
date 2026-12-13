export declare const createEmailVerification: (userId: string, tokenHash: string) => Promise<{
    tokenHash: string;
    expiresAt: Date;
    userId: string;
}>;
export declare const findVerificationToken: (tokenHash: string) => Promise<{
    tokenHash: string;
    expiresAt: Date;
    userId: string;
} | null>;
//# sourceMappingURL=emailVerification.repo.d.ts.map