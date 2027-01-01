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
exports.deleteReviewS = exports.editReviewS = exports.addReviewS = exports.getReviewsS = void 0;
const redis_1 = __importDefault(require("../../config/redis"));
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const invalidateCache_1 = __importDefault(require("../../utils/invalidateCache"));
const responseStatus_1 = require("../../utils/responseStatus");
const book_repo_1 = require("../Books/book.repo");
const review_repo_1 = require("./review.repo");
const getReviewsS = (query) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const pageSize = (_a = query.pageSize) !== null && _a !== void 0 ? _a : 10;
    const currentPage = (_b = query.currentPage) !== null && _b !== void 0 ? _b : 1;
    const skip = (Math.max(currentPage, 1) - 1) * pageSize;
    const where = {};
    if (query.bookId)
        where.bookId = query.bookId;
    if (query.userId)
        where.userId = query.userId;
    if (query.rating !== undefined)
        where.rating = query.rating;
    const [reviews, totalCount] = yield Promise.all([
        (0, review_repo_1.getReviews)(where, skip, pageSize),
        (0, review_repo_1.getReviewsCount)(where),
    ]);
    return {
        reviews,
        currentPage,
        pageSize,
        totalPage: Math.ceil(totalCount / pageSize),
        totalCount,
    };
});
exports.getReviewsS = getReviewsS;
const addReviewS = (userId, review) => __awaiter(void 0, void 0, void 0, function* () {
    const existingReview = yield (0, review_repo_1.getReview)(userId, review.bookId);
    if (existingReview) {
        throw new errorClass_1.default("Review already exists", 400, responseStatus_1.responseStatus.FAILED);
    }
    review.userId = userId;
    yield (0, book_repo_1.addRate)(review.bookId, review.rating);
    yield (0, review_repo_1.addReview)(review);
    yield (0, invalidateCache_1.default)(`book:${review.bookId}`);
    return review;
});
exports.addReviewS = addReviewS;
const editReviewS = (review) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const existingReview = yield (0, review_repo_1.getReviewById)(review.reviewId);
    if (!existingReview) {
        throw new errorClass_1.default("Review Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const reviewData = {
        reviewId: existingReview.id.toString(),
        rating: (typeof review.rating === 'number') ? review.rating : existingReview.rating,
        // ensure review is a string (fall back to existing review or empty string)
        review: (typeof review.review === 'string') ? review.review : ((_a = existingReview.review) !== null && _a !== void 0 ? _a : '')
    };
    if (review.rating !== undefined && review.rating >= 0) {
        yield (0, book_repo_1.editRate)(existingReview.bookId.toString(), review.rating, existingReview.rating);
    }
    yield (0, review_repo_1.editReview)(reviewData);
    yield (0, invalidateCache_1.default)(`book:${existingReview.bookId}`);
    const test = yield redis_1.default.get(`book:${existingReview.bookId}`);
    return review;
});
exports.editReviewS = editReviewS;
const deleteReviewS = (reviewId) => __awaiter(void 0, void 0, void 0, function* () {
    const existingReview = yield (0, review_repo_1.getReviewById)(reviewId);
    if (!existingReview) {
        throw new errorClass_1.default("Review Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    yield (0, book_repo_1.deleteRate)(existingReview.bookId.toString(), existingReview.rating);
    yield (0, review_repo_1.deleteReview)(reviewId.toString());
    yield (0, invalidateCache_1.default)(`book:${existingReview.bookId}`);
    return existingReview;
});
exports.deleteReviewS = deleteReviewS;
//# sourceMappingURL=review.service.js.map