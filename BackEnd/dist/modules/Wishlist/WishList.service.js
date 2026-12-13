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
exports.moveToCartS = exports.deleteBookWS = exports.addBookWishListS = exports.getWishListS = void 0;
const WishList_repo_1 = require("./WishList.repo");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const Cart_service_1 = require("../Cart/Cart.service");
const prisma_1 = require("../../config/prisma");
// import { findCartByUserId, insertCart } from "../Cart/Cart.repo"
const getWishListS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const res = yield (0, WishList_repo_1.getWishListByUserId)(userId);
    if (!res) {
        const newWishList = yield (0, WishList_repo_1.addEmptyWishList)(userId);
        return newWishList;
    }
    return res;
});
exports.getWishListS = getWishListS;
const addBookWishListS = (userId, bookId) => __awaiter(void 0, void 0, void 0, function* () {
    const wishList = yield (0, WishList_repo_1.getWishListByUserId)(userId);
    if (!wishList) {
        yield (0, WishList_repo_1.addWishList)(userId, [bookId]);
        return bookId;
    }
    const hasBook = yield (0, WishList_repo_1.WHasBook)(userId, bookId);
    if (hasBook) {
        return hasBook;
    }
    yield (0, WishList_repo_1.addBookW)(bookId, userId);
    return bookId;
});
exports.addBookWishListS = addBookWishListS;
const deleteBookWS = (userId, bookId) => __awaiter(void 0, void 0, void 0, function* () {
    const wishList = yield (0, WishList_repo_1.getWishListByUserId)(userId);
    if (!wishList) {
        throw new errorClass_1.default("WishList Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    const hasBook = yield (0, WishList_repo_1.WHasBook)(userId, bookId);
    if (!hasBook) {
        throw new errorClass_1.default("book Not Found In Wishlist", 404, responseStatus_1.responseStatus.FAILED);
    }
    yield (0, WishList_repo_1.deleteBookW)(userId, bookId);
    return bookId;
});
exports.deleteBookWS = deleteBookWS;
const moveToCartS = (userId, bookId) => __awaiter(void 0, void 0, void 0, function* () {
    return prisma_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        // 1. Check wishlist
        const wishList = yield (0, WishList_repo_1.getWishListByUserId)(userId, tx);
        if (!wishList) {
            throw new errorClass_1.default("WishList Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 2. Check book in wishlist
        const hasBook = yield (0, WishList_repo_1.WHasBook)(userId, bookId, tx);
        if (!hasBook) {
            throw new errorClass_1.default("book Not Found In Wishlist", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 3. Get book
        // 4. Add Book to cart
        yield (0, Cart_service_1.addProductInCart_S)({
            userId,
            bookId,
            quantity: 1
        }, tx);
        // 5. Remove Book from wishlist
        yield (0, WishList_repo_1.deleteBookW)(userId, bookId, tx);
        return bookId;
    }));
});
exports.moveToCartS = moveToCartS;
//# sourceMappingURL=WishList.service.js.map