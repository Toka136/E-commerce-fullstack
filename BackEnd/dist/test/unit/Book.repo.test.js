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
const client_1 = require("../../generated/prisma/client");
const book_repo_1 = require("../../modules/Books/book.repo");
const { mockBook } = vitest_1.vi.hoisted(() => ({
    mockBook: {
        create: vitest_1.vi.fn(),
        findUnique: vitest_1.vi.fn(),
        findMany: vitest_1.vi.fn(),
        delete: vitest_1.vi.fn(),
        update: vitest_1.vi.fn(),
        count: vitest_1.vi.fn(),
        updateMany: vitest_1.vi.fn()
    }
}));
const mockBookData = {
    title: "book",
    author: "author",
    price: new client_1.Prisma.Decimal(100),
    description: "description",
    coverImage: "image",
    stock: 10,
    imagePublicId: "1",
    pages: 10,
    categoryId: "1"
};
const mockCreatedBook = Object.assign(Object.assign({ id: "1" }, mockBookData), { rate: { average: 0, count: 0 } });
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        book: mockBook
    }
}));
(0, vitest_1.describe)("Book Repo", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.describe)("insertBook", () => {
        (0, vitest_1.it)("should create a book and return it", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.create.mockResolvedValue(mockCreatedBook);
            const result = yield (0, book_repo_1.insertBook)(mockBookData);
            (0, vitest_1.expect)(mockBook.create).toHaveBeenCalledWith({
                data: Object.assign(Object.assign({}, mockBookData), { rate: { create: {} } })
            });
            (0, vitest_1.expect)(result).toEqual(mockCreatedBook);
        }));
    });
    (0, vitest_1.describe)("findBookByName", () => {
        (0, vitest_1.it)("should find a book by name and return it", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findUnique.mockResolvedValue(mockCreatedBook);
            const book = yield (0, book_repo_1.findBookByName)("book");
            (0, vitest_1.expect)(book).toEqual(mockCreatedBook);
            (0, vitest_1.expect)(mockBook.findUnique).toHaveBeenCalledWith({ where: { title: "book" } });
        }));
        (0, vitest_1.it)("should return null if the book does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findUnique.mockResolvedValue(null);
            const book = yield (0, book_repo_1.findBookByName)("undefined");
            (0, vitest_1.expect)(book).toEqual(null);
            (0, vitest_1.expect)(mockBook.findUnique).toHaveBeenCalledWith({ where: { title: "undefined" } });
        }));
    });
    (0, vitest_1.describe)("findBookById", () => {
        (0, vitest_1.it)("should find a book by id and return it with category and rate", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockFullBook = Object.assign(Object.assign({}, mockCreatedBook), { category: {
                    id: "category-1",
                    name: "Science Fiction",
                    slug: "science-fiction",
                } });
            mockBook.findUnique.mockResolvedValue(mockFullBook);
            const book = yield (0, book_repo_1.findBookById)("1");
            (0, vitest_1.expect)(book).toEqual(mockFullBook);
            (0, vitest_1.expect)(mockBook.findUnique).toHaveBeenCalledWith({ where: { id: "1" },
                include: {
                    category: {
                        omit: {
                            description: true,
                        },
                    },
                    rate: {
                        select: {
                            average: true,
                            count: true,
                        },
                    },
                }, });
        }));
        (0, vitest_1.it)("should return null if the book does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findUnique.mockResolvedValue(null);
            const result = yield (0, book_repo_1.findBookById)("unknown-id");
            (0, vitest_1.expect)(mockBook.findUnique).toHaveBeenCalledWith({
                where: { id: "unknown-id" },
                include: {
                    category: {
                        omit: {
                            description: true,
                        },
                    },
                    rate: {
                        select: {
                            average: true,
                            count: true,
                        },
                    },
                },
            });
            (0, vitest_1.expect)(result).toBeNull();
        }));
    });
    (0, vitest_1.describe)("findOnlyBookById", () => {
        (0, vitest_1.it)("should find a book by id using prisma by default", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findUnique.mockResolvedValue(mockCreatedBook);
            const result = yield (0, book_repo_1.findOnlyBookById)("1");
            (0, vitest_1.expect)(result).toEqual(mockCreatedBook);
            (0, vitest_1.expect)(mockBook.findUnique).toHaveBeenCalledWith({
                where: { id: "1" },
            });
        }));
        (0, vitest_1.it)("should use transaction client if provided", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockTx = {
                book: {
                    findUnique: vitest_1.vi.fn().mockResolvedValue(mockCreatedBook)
                }
            };
            const result = yield (0, book_repo_1.findOnlyBookById)("1", mockTx);
            (0, vitest_1.expect)(result).toEqual(mockCreatedBook);
            (0, vitest_1.expect)(mockTx.book.findUnique).toHaveBeenCalledWith({
                where: { id: "1" }
            });
            (0, vitest_1.expect)(mockBook.findUnique).not.toHaveBeenCalled();
        }));
    });
    (0, vitest_1.describe)("updateBook", () => {
        (0, vitest_1.it)("should update a book and return the updated book", () => __awaiter(void 0, void 0, void 0, function* () {
            const updatedBook = Object.assign(Object.assign({}, mockCreatedBook), { title: "updated book" });
            const updateData = Object.assign(Object.assign({}, mockBookData), { title: "updated book" });
            mockBook.update.mockResolvedValue(updatedBook);
            const result = yield (0, book_repo_1.updateBook)(updateData, "1");
            (0, vitest_1.expect)(result).toEqual(updatedBook);
            (0, vitest_1.expect)(mockBook.update).toHaveBeenCalledWith({
                where: { id: "1" },
                data: updateData,
            });
        }));
    });
    (0, vitest_1.describe)("incrementStock", () => {
        (0, vitest_1.it)("should increment book stock using prisma by default", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.updateMany.mockResolvedValue({ count: 1 });
            const result = yield (0, book_repo_1.incrementStock)("1", 5);
            (0, vitest_1.expect)(result).toEqual({ count: 1 });
            (0, vitest_1.expect)(mockBook.updateMany).toHaveBeenCalledWith({
                where: { id: "1" },
                data: {
                    stock: { increment: 5 },
                },
            });
        }));
        (0, vitest_1.it)("should use transaction client if provided", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockTx = {
                book: {
                    updateMany: vitest_1.vi.fn().mockResolvedValue({ count: 1 }),
                },
            };
            const result = yield (0, book_repo_1.incrementStock)("1", 5, mockTx);
            (0, vitest_1.expect)(result).toEqual({ count: 1 });
            (0, vitest_1.expect)(mockTx.book.updateMany).toHaveBeenCalledWith({
                where: { id: "1" },
                data: {
                    stock: { increment: 5 },
                },
            });
            (0, vitest_1.expect)(mockBook.updateMany).not.toHaveBeenCalled();
        }));
    });
    (0, vitest_1.describe)("deleteBook", () => {
        (0, vitest_1.it)("should delete a book and return it", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.delete.mockResolvedValue(mockCreatedBook);
            const result = yield (0, book_repo_1.deleteBook)("1");
            (0, vitest_1.expect)(result).toEqual(mockCreatedBook);
            (0, vitest_1.expect)(mockBook.delete).toHaveBeenCalledWith({
                where: { id: "1" },
            });
        }));
    });
    (0, vitest_1.describe)("findBooks", () => {
        (0, vitest_1.beforeEach)(() => {
            vitest_1.vi.clearAllMocks();
        });
        (0, vitest_1.it)("should find books based on provided params", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockBooks = [mockCreatedBook];
            const skip = 10;
            const take = 5;
            const filter = {
                categoryId: "1",
            };
            const sort = [{ createdAt: "desc" }];
            mockBook.findMany.mockResolvedValue(mockBooks);
            const result = yield (0, book_repo_1.findBooks)(skip, take, filter, sort);
            (0, vitest_1.expect)(result).toEqual(mockBooks);
            (0, vitest_1.expect)(mockBook.findMany).toHaveBeenCalledWith({
                where: filter,
                include: {
                    category: {
                        omit: {
                            description: true,
                        },
                    },
                },
                skip,
                take,
                orderBy: sort,
            });
        }));
        (0, vitest_1.it)("should return an empty array if no books are found", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findMany.mockResolvedValue([]);
            const skip = 10;
            const take = 5;
            const filter = {
                categoryId: "1",
            };
            const sort = [{ createdAt: "desc" }];
            const result = yield (0, book_repo_1.findBooks)(skip, take, filter, sort);
            (0, vitest_1.expect)(result).toEqual([]);
        }));
    });
    (0, vitest_1.describe)("getBooksCount", () => {
        (0, vitest_1.it)("should return the number of books matching the filter", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.count.mockResolvedValue(5);
            const filter = {
                categoryId: "1",
            };
            const result = yield (0, book_repo_1.getBooksCount)(filter);
            (0, vitest_1.expect)(result).toBe(5);
            (0, vitest_1.expect)(mockBook.count).toHaveBeenCalledWith({
                where: filter,
            });
        }));
    });
    (0, vitest_1.describe)("findOrderBooks", () => {
        (0, vitest_1.it)("should find books using the provided ids", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockBooks = [mockCreatedBook];
            mockBook.findMany.mockResolvedValue(mockBooks);
            const result = yield (0, book_repo_1.findOrderBooks)(["1", "2"]);
            (0, vitest_1.expect)(result).toEqual(mockBooks);
            (0, vitest_1.expect)(mockBook.findMany).toHaveBeenCalledWith({
                where: {
                    id: {
                        in: ["1", "2"],
                    },
                },
            });
        }));
        (0, vitest_1.it)("should use transaction client if provided", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockTx = {
                book: {
                    findMany: vitest_1.vi.fn().mockResolvedValue([mockCreatedBook]),
                },
            };
            const result = yield (0, book_repo_1.findOrderBooks)(["1"], mockTx);
            (0, vitest_1.expect)(result).toEqual([mockCreatedBook]);
            (0, vitest_1.expect)(mockTx.book.findMany).toHaveBeenCalledWith({
                where: {
                    id: {
                        in: ["1"],
                    },
                },
            });
            (0, vitest_1.expect)(mockBook.findMany).not.toHaveBeenCalled();
        }));
    });
    (0, vitest_1.describe)("getBooksbyCategory", () => {
        (0, vitest_1.it)("should return books belonging to a category", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockBooks = [mockCreatedBook];
            mockBook.findMany.mockResolvedValue(mockBooks);
            const result = yield (0, book_repo_1.getBooksbyCategory)("1");
            (0, vitest_1.expect)(result).toEqual(mockBooks);
            (0, vitest_1.expect)(mockBook.findMany).toHaveBeenCalledWith({
                where: {
                    categoryId: "1",
                },
            });
        }));
        (0, vitest_1.it)("should return an empty array if category has no books", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.findMany.mockResolvedValue([]);
            const result = yield (0, book_repo_1.getBooksbyCategory)("999");
            (0, vitest_1.expect)(result).toEqual([]);
        }));
    });
    (0, vitest_1.describe)("booksCount", () => {
        (0, vitest_1.it)("should return total number of books", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.count.mockResolvedValue(10);
            const result = yield (0, book_repo_1.booksCount)();
            (0, vitest_1.expect)(result).toBe(10);
            (0, vitest_1.expect)(mockBook.count).toHaveBeenCalledWith();
        }));
    });
    (0, vitest_1.describe)("booksCountByDate", () => {
        (0, vitest_1.it)("should return books created within the given date range", () => __awaiter(void 0, void 0, void 0, function* () {
            const startDate = new Date("2026-01-01");
            const endDate = new Date("2026-02-01");
            mockBook.count.mockResolvedValue(5);
            const result = yield (0, book_repo_1.booksCountByDate)(startDate, endDate);
            (0, vitest_1.expect)(result).toBe(5);
            (0, vitest_1.expect)(mockBook.count).toHaveBeenCalledWith({
                where: {
                    createdAt: {
                        gte: startDate,
                        lt: endDate,
                    },
                },
            });
        }));
    });
    (0, vitest_1.describe)("updateStock", () => {
        (0, vitest_1.it)("should return true if stock is successfully decremented", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.updateMany.mockResolvedValue({ count: 1 });
            const result = yield (0, book_repo_1.updateStock)("1", 3);
            (0, vitest_1.expect)(result).toEqual(true);
            (0, vitest_1.expect)(mockBook.updateMany).toHaveBeenCalledWith({
                where: {
                    id: "1",
                    stock: { gte: 3 }
                },
                data: {
                    stock: { decrement: 3 }
                }
            });
        }));
        (0, vitest_1.it)("should return false if stock is insufficient", () => __awaiter(void 0, void 0, void 0, function* () {
            mockBook.updateMany.mockResolvedValue({ count: 0 });
            const result = yield (0, book_repo_1.updateStock)("1", 100);
            (0, vitest_1.expect)(result).toBe(false);
        }));
        (0, vitest_1.it)("should use transaction client if provided", () => __awaiter(void 0, void 0, void 0, function* () {
            const mockTx = {
                book: {
                    updateMany: vitest_1.vi.fn().mockResolvedValue({ count: 1 }),
                },
            };
            const result = yield (0, book_repo_1.updateStock)("1", 5, mockTx);
            (0, vitest_1.expect)(result).toBe(true);
            (0, vitest_1.expect)(mockTx.book.updateMany).toHaveBeenCalled();
            (0, vitest_1.expect)(mockBook.updateMany).not.toHaveBeenCalled();
        }));
    });
});
//# sourceMappingURL=Book.repo.test.js.map