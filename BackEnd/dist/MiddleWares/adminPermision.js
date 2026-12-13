"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminPermision = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorClass_1 = __importDefault(require("../utils/errorClass"));
const responseStatus_1 = require("../utils/responseStatus");
const adminPermision = (req, res, Next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessToken = req.cookies.accessToken;
        const userInfo = jsonwebtoken_1.default.verify(accessToken, process.env.JWT_SECRET_KEY);
        if (userInfo) {
            if (userInfo.role !== "ADMIN") {
                Next(new errorClass_1.default("You are not admin", 403, responseStatus_1.responseStatus.FAILED));
            }
            Next();
        }
        else {
            Next(new errorClass_1.default("You are not admin", 403, responseStatus_1.responseStatus.FAILED));
        }
    }
    catch (err) {
        const error = err;
        Next(new errorClass_1.default(error.message, 401, responseStatus_1.responseStatus.FAILED));
    }
});
exports.adminPermision = adminPermision;
//# sourceMappingURL=adminPermision.js.map