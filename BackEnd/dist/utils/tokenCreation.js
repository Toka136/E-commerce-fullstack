"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenCreation = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const TokenCreation = (payload, expiresIn) => {
    if (!process.env.JWT_SECRET_KEY) {
        throw new Error("JWT_SECRET_KEY is not defined in the environment variables.");
    }
    const token = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: expiresIn ? expiresIn : "1m" });
    return token;
};
exports.TokenCreation = TokenCreation;
//# sourceMappingURL=tokenCreation.js.map