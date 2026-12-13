declare class appError extends Error {
    statusCode: number;
    statusText: string;
    constructor(message: string, statusCode: number, statusText: string);
}
export default appError;
//# sourceMappingURL=errorClass.d.ts.map