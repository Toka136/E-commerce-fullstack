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
exports.deleteReviewC = exports.editReviewC = exports.addReviewC = exports.getReviewsC = void 0;
const review_service_1 = require("./review.service");
const review_validation_1 = require("./review.validation");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const getReviewsC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const parsed = review_validation_1.getReviewsQuerySchema.safeParse(req.query);
        if (!parsed.success) {
            const issue = parsed.error.issues[0];
            const msg = issue ? `${issue.path.join(".")} ${issue.message}`.trim() : "Invalid query parameters";
            throw new errorClass_1.default(msg, 400, responseStatus_1.responseStatus.ERROR);
        }
        const result = yield (0, review_service_1.getReviewsS)(parsed.data);
        res.status(200).json({
            status: "success",
            message: "Reviews Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getReviewsC = getReviewsC;
const addReviewC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const accessToken = req.cookies.accessToken;
        if (!accessToken) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, review_service_1.addReviewS)((_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id.toString()) !== null && _b !== void 0 ? _b : "", req.body);
        res.status(200).json({
            status: "success",
            message: "Review Added Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addReviewC = addReviewC;
const editReviewC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, review_service_1.editReviewS)(req.body);
        res.status(200).json({
            status: "success",
            message: "Review Updated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.editReviewC = editReviewC;
const deleteReviewC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, review_service_1.deleteReviewS)(req.body.reviewId);
        res.status(200).json({
            status: "success",
            message: "Review Deleted Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteReviewC = deleteReviewC;
//# sourceMappingURL=review.controller.js.map