"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationSchema = void 0;
const errorClass_1 = __importDefault(require("../utils/errorClass"));
const responseStatus_1 = require("../utils/responseStatus");
const validationSchema = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (result.success) {
            req.body = result.data;
            next();
        }
        else {
            next(new errorClass_1.default(`${result.error.issues[0].path[0]} ${result.error.issues[0].message}`, 400, responseStatus_1.responseStatus.ERROR));
        }
    };
};
exports.validationSchema = validationSchema;
//# sourceMappingURL=Validation.js.map