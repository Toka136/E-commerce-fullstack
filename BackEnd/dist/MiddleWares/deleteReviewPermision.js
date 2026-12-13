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
exports.deleteReviewPermision = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorClass_1 = __importDefault(require("../utils/errorClass"));
const responseStatus_1 = require("../utils/responseStatus");
const review_repo_1 = require("../modules/Reviews/review.repo");
const deleteReviewPermision = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const accessToken = req.cookies.accessToken;
        const userInfo = jsonwebtoken_1.default.verify(accessToken, process.env.JWT_SECRET_KEY);
        const reviewId = req.body.reviewId;
        if (!reviewId) {
            throw new errorClass_1.default("Review Id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        if (userInfo) {
            const review = yield (0, review_repo_1.getReviewById)(reviewId);
            if (!review) {
                throw new errorClass_1.default("Review Not Found", 404, responseStatus_1.responseStatus.FAILED);
            }
            if (userInfo.role === "admin") {
                return next();
            }
            if (review.userId.toString() !== userInfo.id.toString()) {
                return next(new errorClass_1.default("You are not authorized", 403, responseStatus_1.responseStatus.FAILED));
            }
            return next();
        }
    }
    catch (err) {
        const error = err;
        return next(new errorClass_1.default(error.message, 401, responseStatus_1.responseStatus.FAILED));
    }
});
exports.deleteReviewPermision = deleteReviewPermision;
//# sourceMappingURL=deleteReviewPermision.js.map