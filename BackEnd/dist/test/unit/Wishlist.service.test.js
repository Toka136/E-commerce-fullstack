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
const vitest_1 = require("vitest");
const WishList_service_1 = require("../../modules/Wishlist/WishList.service");
const responseStatus_1 = require("../../utils/responseStatus");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const { mockAddEmptyWishList, mockAddBookW, mockAddWishList, mockDeleteBookW, mockGetWishListByUserId, mockWHasBook } = vitest_1.vi.hoisted(() => ({
    mockAddEmptyWishList: vitest_1.vi.fn(),
    mockAddBookW: vitest_1.vi.fn(),
    mockAddWishList: vitest_1.vi.fn(),
    mockDeleteBookW: vitest_1.vi.fn(),
    mockGetWishListByUserId: vitest_1.vi.fn(),
    mockWHasBook: vitest_1.vi.fn()
}));
vitest_1.vi.mock("../../modules/Wishlist/WishList.repo", () => ({
    addEmptyWishList: mockAddEmptyWishList,
    addBookW: mockAddBookW,
    addWishList: mockAddWishList,
    deleteBookW: mockDeleteBookW,
    getWishListByUserId: mockGetWishListByUserId,
    WHasBook: mockWHasBook
}));
(0, vitest_1.describe)("wishList Service", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.describe)("getWishListS", () => {
        (0, vitest_1.beforeEach)(() => {
            vitest_1.vi.clearAllMocks();
        });
        (0, vitest_1.it)("should return  existing wishList", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "1";
            const wishList = {
                "id": "1",
                "userId": "1",
                "items": [{ "title": "1", "coverImage": "1", "price": 1, "stock": 1, "author": "1", "id": "1" }]
            };
            mockGetWishListByUserId.mockResolvedValue(wishList);
            const result = yield (0, WishList_service_1.getWishListS)(userId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(result).toEqual(wishList);
            (0, vitest_1.expect)(mockAddEmptyWishList).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should create and return a new wishList", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "1";
            mockGetWishListByUserId.mockResolvedValue(null);
            mockAddEmptyWishList.mockResolvedValue({
                "id": "1",
                "userId": "1",
                "items": []
            });
            const result = yield (0, WishList_service_1.getWishListS)(userId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockAddEmptyWishList).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(result).toEqual({
                "id": "1",
                "userId": "1",
                "items": []
            });
        }));
    });
    (0, vitest_1.describe)("addBookWishListS", () => {
        (0, vitest_1.beforeEach)(() => {
            vitest_1.vi.clearAllMocks();
        });
        const userId = "1";
        const bookId = "1";
        (0, vitest_1.it)("should create new wishlist and add book", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue(null);
            const result = yield (0, WishList_service_1.addBookWishListS)(userId, bookId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockAddWishList).toHaveBeenCalledWith(userId, [bookId]);
            (0, vitest_1.expect)(result).toEqual(bookId);
            (0, vitest_1.expect)(mockAddBookW).not.toHaveBeenCalled();
            (0, vitest_1.expect)(mockWHasBook).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("return existing bookId", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue({
                "id": "1",
                "userId": "1",
                "items": [{ "id": "1" }]
            });
            mockWHasBook.mockResolvedValue("1");
            const result = yield (0, WishList_service_1.addBookWishListS)(userId, bookId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockWHasBook).toHaveBeenCalledWith(userId, bookId);
            (0, vitest_1.expect)(result).toEqual("1");
            (0, vitest_1.expect)(mockAddWishList).not.toHaveBeenCalled();
            (0, vitest_1.expect)(mockAddBookW).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should add book to existing wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue({
                "id": "1",
                "userId": "1",
                "items": []
            });
            mockWHasBook.mockResolvedValue(null);
            mockAddBookW.mockResolvedValue("1");
            const result = yield (0, WishList_service_1.addBookWishListS)(userId, bookId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockWHasBook).toHaveBeenCalledWith(userId, bookId);
            (0, vitest_1.expect)(result).toEqual("1");
            (0, vitest_1.expect)(mockAddBookW).toHaveBeenCalledWith(bookId, userId);
            (0, vitest_1.expect)(mockAddWishList).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should propagate error if adding book fails", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue({
                id: "1",
                userId,
                items: [],
            });
            mockWHasBook.mockResolvedValue(null);
            const error = new Error("Failed to add book");
            mockAddBookW.mockRejectedValue(error);
            yield (0, vitest_1.expect)((0, WishList_service_1.addBookWishListS)(userId, bookId)).rejects.toThrow("Failed to add book");
            (0, vitest_1.expect)(mockAddBookW).toHaveBeenCalledWith(bookId, userId);
        }));
    });
    (0, vitest_1.describe)("deleteBookWS", () => {
        (0, vitest_1.beforeEach)(() => {
            vitest_1.vi.clearAllMocks();
        });
        const userId = "1";
        const bookId = "1";
        (0, vitest_1.it)("should delete book from wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue({
                "id": "1",
                "userId": "1",
                "items": [{ "id": "1" }]
            });
            mockWHasBook.mockResolvedValue("1");
            mockDeleteBookW.mockResolvedValue("1");
            const result = yield (0, WishList_service_1.deleteBookWS)(userId, bookId);
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockWHasBook).toHaveBeenCalledWith(userId, bookId);
            (0, vitest_1.expect)(result).toEqual("1");
            (0, vitest_1.expect)(mockDeleteBookW).toHaveBeenCalledWith(userId, bookId);
        }));
        (0, vitest_1.it)("should throw error if wishlist not found", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue(null);
            const error = yield (0, WishList_service_1.deleteBookWS)(userId, bookId).catch((err) => err);
            (0, vitest_1.expect)(error).toBeInstanceOf(errorClass_1.default);
            (0, vitest_1.expect)(error).toMatchObject({
                message: "WishList Not Found",
                statusCode: 404,
                statusText: responseStatus_1.responseStatus.FAILED,
            });
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockWHasBook).not.toHaveBeenCalled();
            (0, vitest_1.expect)(mockDeleteBookW).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should throw error if book not found", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetWishListByUserId.mockResolvedValue({
                "id": "1",
                "userId": "1",
                "items": []
            });
            mockWHasBook.mockResolvedValue(null);
            const error = yield (0, WishList_service_1.deleteBookWS)(userId, bookId).catch((err) => err);
            (0, vitest_1.expect)(error).toBeInstanceOf(errorClass_1.default);
            (0, vitest_1.expect)(error).toMatchObject({
                message: "book Not Found In Wishlist",
                statusCode: 404,
                statusText: responseStatus_1.responseStatus.FAILED,
            });
            (0, vitest_1.expect)(mockGetWishListByUserId).toHaveBeenCalledWith(userId);
            (0, vitest_1.expect)(mockWHasBook).toHaveBeenCalledWith(userId, bookId);
            (0, vitest_1.expect)(mockDeleteBookW).not.toHaveBeenCalled();
        }));
    });
});
//# sourceMappingURL=Wishlist.service.test.js.map