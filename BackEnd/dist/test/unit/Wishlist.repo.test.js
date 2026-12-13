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
const vitest_1 = require("vitest");
const { mockWishList } = vitest_1.vi.hoisted(() => ({
    mockWishList: {
        create: vitest_1.vi.fn(),
        findUnique: vitest_1.vi.fn(),
        findMany: vitest_1.vi.fn(),
        findFirst: vitest_1.vi.fn(),
        delete: vitest_1.vi.fn(),
        update: vitest_1.vi.fn(),
    },
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        wishList: mockWishList,
    },
}));
const WishList_repo_1 = require("../../modules/Wishlist/WishList.repo");
(0, vitest_1.describe)("Wishlist.repo", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    // =========================
    // addBookW
    // =========================
    (0, vitest_1.describe)("addBookW", () => {
        (0, vitest_1.it)("should add a book to the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            const bookId = "book-1";
            const userId = "user-1";
            const updatedWishlist = {
                id: "wishlist-1",
                userId,
                items: [{ id: bookId }],
            };
            mockWishList.update.mockResolvedValue(updatedWishlist);
            const result = yield (0, WishList_repo_1.addBookW)(bookId, userId);
            (0, vitest_1.expect)(mockWishList.update).toHaveBeenCalledWith({
                where: { userId },
                data: {
                    items: {
                        connect: { id: bookId },
                    },
                },
            });
            (0, vitest_1.expect)(result).toEqual(updatedWishlist);
        }));
    });
    // =========================
    // getWishListByUserId
    // =========================
    (0, vitest_1.describe)("getWishListByUserId", () => {
        (0, vitest_1.it)("should find a wishlist using the default Prisma client", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const wishlist = {
                id: "wishlist-1",
                userId,
                items: [],
            };
            mockWishList.findUnique.mockResolvedValue(wishlist);
            const result = yield (0, WishList_repo_1.getWishListByUserId)(userId);
            (0, vitest_1.expect)(mockWishList.findUnique).toHaveBeenCalledWith({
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
            (0, vitest_1.expect)(result).toEqual(wishlist);
        }));
        (0, vitest_1.it)("should use the provided transaction client", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const txFindUnique = vitest_1.vi.fn().mockResolvedValue({
                id: "wishlist-1",
                userId,
                items: [],
            });
            const tx = {
                wishList: {
                    findUnique: txFindUnique,
                },
            };
            const result = yield (0, WishList_repo_1.getWishListByUserId)(userId, tx);
            (0, vitest_1.expect)(txFindUnique).toHaveBeenCalledWith({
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
            (0, vitest_1.expect)(mockWishList.findUnique).not.toHaveBeenCalled();
            (0, vitest_1.expect)(result).toEqual({
                id: "wishlist-1",
                userId,
                items: [],
            });
        }));
    });
    // =========================
    // addEmptyWishList
    // =========================
    (0, vitest_1.describe)("addEmptyWishList", () => {
        (0, vitest_1.it)("should create an empty wishlist for the user", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const wishlist = {
                id: "wishlist-1",
                userId,
                items: [],
            };
            mockWishList.create.mockResolvedValue(wishlist);
            const result = yield (0, WishList_repo_1.addEmptyWishList)(userId);
            (0, vitest_1.expect)(mockWishList.create).toHaveBeenCalledWith({
                data: { userId },
            });
            (0, vitest_1.expect)(result).toEqual(wishlist);
        }));
    });
    // =========================
    // addWishList
    // =========================
    (0, vitest_1.describe)("addWishList", () => {
        (0, vitest_1.it)("should create a wishlist and connect the provided books", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const items = ["book-1", "book-2"];
            const createdWishlist = {
                id: "wishlist-1",
                userId,
                items: [{ id: "book-1" }, { id: "book-2" }],
            };
            mockWishList.create.mockResolvedValue(createdWishlist);
            const result = yield (0, WishList_repo_1.addWishList)(userId, items);
            (0, vitest_1.expect)(mockWishList.create).toHaveBeenCalledWith({
                data: {
                    userId,
                    items: {
                        connect: items.map((id) => ({ id })),
                    },
                },
            });
            (0, vitest_1.expect)(result).toEqual(createdWishlist);
        }));
        (0, vitest_1.it)("should create a wishlist with no books when items is empty", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const items = [];
            const createdWishlist = {
                id: "wishlist-1",
                userId,
                items: [],
            };
            mockWishList.create.mockResolvedValue(createdWishlist);
            const result = yield (0, WishList_repo_1.addWishList)(userId, items);
            (0, vitest_1.expect)(mockWishList.create).toHaveBeenCalledWith({
                data: {
                    userId,
                    items: {
                        connect: [],
                    },
                },
            });
            (0, vitest_1.expect)(result).toEqual(createdWishlist);
        }));
    });
    // =========================
    // deleteBookW
    // =========================
    (0, vitest_1.describe)("deleteBookW", () => {
        (0, vitest_1.it)("should remove a book from the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const bookId = "book-1";
            const updatedWishlist = {
                id: "wishlist-1",
                userId,
                items: [],
            };
            mockWishList.update.mockResolvedValue(updatedWishlist);
            const result = yield (0, WishList_repo_1.deleteBookW)(userId, bookId);
            (0, vitest_1.expect)(mockWishList.update).toHaveBeenCalledWith({
                where: { userId },
                data: {
                    items: {
                        disconnect: { id: bookId },
                    },
                },
            });
            (0, vitest_1.expect)(result).toEqual(updatedWishlist);
        }));
        (0, vitest_1.it)("should use the provided transaction client", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const bookId = "book-1";
            const txUpdate = vitest_1.vi.fn().mockResolvedValue({
                id: "wishlist-1",
                userId,
                items: [],
            });
            const tx = {
                wishList: {
                    update: txUpdate,
                },
            };
            const result = yield (0, WishList_repo_1.deleteBookW)(userId, bookId, tx);
            (0, vitest_1.expect)(txUpdate).toHaveBeenCalledWith({
                where: { userId },
                data: {
                    items: {
                        disconnect: { id: bookId },
                    },
                },
            });
            (0, vitest_1.expect)(mockWishList.update).not.toHaveBeenCalled();
            (0, vitest_1.expect)(result).toEqual({
                id: "wishlist-1",
                userId,
                items: [],
            });
        }));
    });
    // =========================
    // deleteWishList
    // =========================
    (0, vitest_1.describe)("deleteWishList", () => {
        (0, vitest_1.it)("should delete the user's wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const deletedWishlist = {
                id: "wishlist-1",
                userId,
                items: [],
            };
            mockWishList.delete.mockResolvedValue(deletedWishlist);
            const result = yield (0, WishList_repo_1.deleteWishList)(userId);
            (0, vitest_1.expect)(mockWishList.delete).toHaveBeenCalledWith({
                where: { userId },
            });
            (0, vitest_1.expect)(result).toEqual(deletedWishlist);
        }));
    });
    // =========================
    // WHasBook
    // =========================
    (0, vitest_1.describe)("WHasBook", () => {
        (0, vitest_1.it)("should return the wishlist when the book exists in it", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const bookId = "book-1";
            const wishlist = {
                id: "wishlist-1",
            };
            mockWishList.findFirst.mockResolvedValue(wishlist);
            const result = yield (0, WishList_repo_1.WHasBook)(userId, bookId);
            (0, vitest_1.expect)(mockWishList.findFirst).toHaveBeenCalledWith({
                where: {
                    userId,
                    items: {
                        some: {
                            id: bookId,
                        },
                    },
                },
                select: {
                    id: true,
                },
            });
            (0, vitest_1.expect)(result).toEqual(wishlist);
        }));
        (0, vitest_1.it)("should return null when the book is not in the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockWishList.findFirst.mockResolvedValue(null);
            const result = yield (0, WishList_repo_1.WHasBook)("user-1", "book-1");
            (0, vitest_1.expect)(result).toBeNull();
        }));
        (0, vitest_1.it)("should use the provided transaction client", () => __awaiter(void 0, void 0, void 0, function* () {
            const userId = "user-1";
            const bookId = "book-1";
            const txFindFirst = vitest_1.vi.fn().mockResolvedValue({
                id: "wishlist-1",
            });
            const tx = {
                wishList: {
                    findFirst: txFindFirst,
                },
            };
            const result = yield (0, WishList_repo_1.WHasBook)(userId, bookId, tx);
            (0, vitest_1.expect)(txFindFirst).toHaveBeenCalledWith({
                where: {
                    userId,
                    items: {
                        some: {
                            id: bookId,
                        },
                    },
                },
                select: {
                    id: true,
                },
            });
            (0, vitest_1.expect)(mockWishList.findFirst).not.toHaveBeenCalled();
            (0, vitest_1.expect)(result).toEqual({
                id: "wishlist-1",
            });
        }));
    });
});
//# sourceMappingURL=Wishlist.repo.test.js.map