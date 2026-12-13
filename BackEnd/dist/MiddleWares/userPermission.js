"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userPermission = void 0;
const errorClass_1 = __importDefault(require("../utils/errorClass"));
const responseStatus_1 = require("../utils/responseStatus");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userPermission = (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken;
        if (!accessToken) {
            throw new errorClass_1.default("Please login to get access.", 401, responseStatus_1.responseStatus.FAILED);
        }
        const userInfo = jsonwebtoken_1.default.verify(accessToken, process.env.JWT_SECRET_KEY);
        if (userInfo) {
            if (userInfo.role !== "USER") {
                next(new errorClass_1.default("Please Login First", 403, responseStatus_1.responseStatus.FAILED));
            }
            next();
        }
    }
    catch (err) {
        const error = err;
        next(new errorClass_1.default(error.message, 401, responseStatus_1.responseStatus.FAILED));
    }
};
exports.userPermission = userPermission;
//# sourceMappingURL=userPermission.js.map