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
Object.defineProperty(exports, "__esModule", { value: true });
exports.veifyEmailC = void 0;
const emailVerification_service_1 = require("./emailVerification.service");
const veifyEmailC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const rowToken = req.body.token;
        yield (0, emailVerification_service_1.verifyEmailS)(rowToken);
        res.status(200).json({
            status: "success",
            message: "User Verified Successfully"
        });
    }
    catch (err) {
        next(err);
    }
});
exports.veifyEmailC = veifyEmailC;
//# sourceMappingURL=emailVerification.controller.js.map