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
exports.WHasBook = exports.deleteWishList = exports.deleteBookW = exports.addWishList = exports.addEmptyWishList = exports.getWishListItemsCount = exports.getWishListByUserId = exports.addBookW = void 0;
const prisma_1 = require("../../config/prisma");
const addBookW = (bookId, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const wishList = yield prisma_1.prisma.wishList.update({
        where: { userId },
        data: {
            items: { connect: { id: bookId } }
        }
    });
    return wishList;
});
exports.addBookW = addBookW;
const getWishListByUserId = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, tx = prisma_1.prisma) {
    return tx.wishList.findUnique({
        where: { userId },
        include: {
            items: {
                select: {
                    id: true,
                    title: true,
                    coverImage: true,
                    price: true,
                    stock: true,
                    author: true,
                },
            },
        },
    });
});
exports.getWishListByUserId = getWishListByUserId;
const getWishListItemsCount = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, tx = prisma_1.prisma) {
    const wishList = yield tx.wishList.findUnique({
        where: { userId },
        include: {
            items: {
                select: {
                    id: true,
                    title: true,
                    coverImage: true,
                    price: true,
                    stock: true,
                    author: true,
                },
            },
        },
    });
    return wishList === null || wishList === void 0 ? void 0 : wishList.items.length;
});
exports.getWishListItemsCount = getWishListItemsCount;
const addEmptyWishList = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const newWishList = yield prisma_1.prisma.wishList.create({
        data: { userId }
    });
    return newWishList;
});
exports.addEmptyWishList = addEmptyWishList;
const addWishList = (userId, items) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("items", items);
    return yield prisma_1.prisma.wishList.create({
        data: {
            userId,
            items: {
                connect: items.map((id) => ({ id })),
            },
        },
    });
});
exports.addWishList = addWishList;
const deleteBookW = (userId_1, bookId_1, ...args_1) => __awaiter(void 0, [userId_1, bookId_1, ...args_1], void 0, function* (userId, bookId, tx = prisma_1.prisma) {
    return yield tx.wishList.update({
        where: { userId },
        data: {
            items: { disconnect: { id: bookId } }
        }
    });
});
exports.deleteBookW = deleteBookW;
const deleteWishList = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.wishList.delete({ where: { userId } });
});
exports.deleteWishList = deleteWishList;
const WHasBook = (userId_1, bookId_1, ...args_1) => __awaiter(void 0, [userId_1, bookId_1, ...args_1], void 0, function* (userId, bookId, tx = prisma_1.prisma) {
    var _a, _b;
    const wishList = yield tx.wishList.findFirst({
        where: {
            userId,
            items: {
                some: {
                    id: bookId,
                },
            },
        },
        select: {
            items: {
                where: {
                    id: bookId,
                },
                select: {
                    id: true,
                },
            },
        },
    });
    return (_b = (_a = wishList === null || wishList === void 0 ? void 0 : wishList.items[0]) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : null;
});
exports.WHasBook = WHasBook;
//# sourceMappingURL=WishList.repo.js.map