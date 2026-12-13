export declare const createResetPasswordToken: (userId: string) => Promise<string>;
export declare const sendResetPasswordLinkS: (email: string) => Promise<string>;
export declare const resetPasswordS: (rawToken: string, newPassword: string) => Promise<void>;
//# sourceMappingURL=resetPassword.service.d.ts.map