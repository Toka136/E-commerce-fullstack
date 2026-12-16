export declare const createResetPassword: (userId: string, tokenHash: string) => Promise<{
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
}>;
export declare const findVerificationToken: (tokenHash: string) => Promise<{
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
} | null>;
export declare const deletePasswordResetToken: (tokenId: string) => Promise<{
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
}>;
//# sourceMappingURL=resetPasswoed.repo.d.ts.map