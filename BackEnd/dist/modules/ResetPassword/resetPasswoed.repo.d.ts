export declare const createResetPassword: (userId: string, tokenHash: string) => Promise<{
    id: string;
    tokenHash: string;
    expiresAt: Date;
    userId: string;
}>;
export declare const findVerificationToken: (tokenHash: string) => Promise<{
    id: string;
    tokenHash: string;
    expiresAt: Date;
    userId: string;
} | null>;
export declare const deletePasswordResetToken: (tokenId: string) => Promise<{
    id: string;
    tokenHash: string;
    expiresAt: Date;
    userId: string;
}>;
//# sourceMappingURL=resetPasswoed.repo.d.ts.map