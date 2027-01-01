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
exports.booksCountWStock0 = exports.booksCountByDate = exports.booksCount = exports.deleteRate = exports.editRate = exports.addRate = exports.getBooksbyCategory = exports.updateStock = exports.findOrderBooks = exports.getBooksCount = exports.findBooks = exports.deleteBook = exports.incrementStock = exports.updateBook = exports.findOnlyBookById = exports.findBookById = exports.insertBook = exports.findBookByName = void 0;
const prisma_1 = require("../../config/prisma");
const client_1 = require("../../generated/prisma/client");
const findBookByName = (title) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.findUnique({ where: { title } });
});
exports.findBookByName = findBookByName;
const insertBook = (book) => __awaiter(void 0, void 0, void 0, function* () {
    let p = new client_1.Prisma.Decimal(book.price);
    return yield prisma_1.prisma.book.create({
        data: Object.assign(Object.assign({}, book), { price: p, rate: {
                create: {}
            } }),
    });
});
exports.insertBook = insertBook;
const findBookById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.findUnique({
        where: { id },
        include: { category: { omit: { description: true } }, rate: { select: { average: true, count: true } } }
    });
});
exports.findBookById = findBookById;
const findOnlyBookById = (id_1, ...args_1) => __awaiter(void 0, [id_1, ...args_1], void 0, function* (id, tx = prisma_1.prisma) {
    return yield tx.book.findUnique({ where: { id } });
});
exports.findOnlyBookById = findOnlyBookById;
const updateBook = (book, id) => __awaiter(void 0, void 0, void 0, function* () {
    let p = new client_1.Prisma.Decimal(book.price);
    return yield prisma_1.prisma.book.update({ where: { id }, data: Object.assign(Object.assign({}, book), { price: p }) });
});
exports.updateBook = updateBook;
const incrementStock = (bookId_1, quantity_1, ...args_1) => __awaiter(void 0, [bookId_1, quantity_1, ...args_1], void 0, function* (bookId, quantity, tx = prisma_1.prisma) {
    return yield tx.book.updateMany({
        where: { id: bookId },
        data: { stock: { increment: quantity } }
    });
});
exports.incrementStock = incrementStock;
const deleteBook = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.delete({ where: { id } });
});
exports.deleteBook = deleteBook;
const findBooks = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (skip = 0, take = 10, filter, sort) {
    return yield prisma_1.prisma.book.findMany({
        where: filter,
        include: {
            category: {
                omit: {
                    description: true
                }
            },
        },
        skip,
        take,
        orderBy: sort,
    });
});
exports.findBooks = findBooks;
const getBooksCount = (filter) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.count({
        where: filter
    });
});
exports.getBooksCount = getBooksCount;
const findOrderBooks = (orderBooksIds_1, ...args_1) => __awaiter(void 0, [orderBooksIds_1, ...args_1], void 0, function* (orderBooksIds, tx = prisma_1.prisma) {
    return yield tx.book.findMany({
        where: { id: { in: orderBooksIds } }
    });
});
exports.findOrderBooks = findOrderBooks;
const updateStock = (bookId_1, quantity_1, ...args_1) => __awaiter(void 0, [bookId_1, quantity_1, ...args_1], void 0, function* (bookId, quantity, tx = prisma_1.prisma) {
    const result = yield tx.book.updateMany({
        where: { id: bookId,
            stock: { gte: quantity }
        },
        data: { stock: { decrement: quantity } }
    });
    return result.count === 1;
});
exports.updateStock = updateStock;
const getBooksbyCategory = (category) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.findMany({ where: { categoryId: category } });
});
exports.getBooksbyCategory = getBooksbyCategory;
const addRate = (bookId, rate) => __awaiter(void 0, void 0, void 0, function* () {
    const currentRate = yield prisma_1.prisma.bookRate.findUnique({
        where: { bookId },
    });
    if (!currentRate) {
        throw new Error("Book rate not found");
    }
    const newCount = currentRate.count + 1;
    const newAverage = (currentRate.average * currentRate.count + rate) / newCount;
    return yield prisma_1.prisma.bookRate.update({
        where: { bookId },
        data: {
            average: newAverage,
            count: newCount,
        },
    });
});
exports.addRate = addRate;
const editRate = (bookId, rate, oldRate) => __awaiter(void 0, void 0, void 0, function* () {
    const currentRate = yield prisma_1.prisma.bookRate.findUnique({
        where: { bookId },
    });
    if (!currentRate) {
        throw new Error("Book rate not found");
    }
    const newAverage = (currentRate.average * currentRate.count - oldRate + rate) / currentRate.count;
    return yield prisma_1.prisma.bookRate.update({
        where: { bookId },
        data: {
            average: newAverage,
        },
    });
});
exports.editRate = editRate;
const deleteRate = (bookId, rate) => __awaiter(void 0, void 0, void 0, function* () {
    const currentRate = yield prisma_1.prisma.bookRate.findUnique({
        where: { bookId },
    });
    if (!currentRate) {
        throw new Error("Book rate not found");
    }
    const newAverage = (currentRate.average * currentRate.count - rate) / (currentRate.count - 1);
    return yield prisma_1.prisma.bookRate.update({
        where: { bookId },
        data: {
            average: newAverage,
            count: currentRate.count - 1,
        },
    });
});
exports.deleteRate = deleteRate;
const booksCount = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.count();
});
exports.booksCount = booksCount;
const booksCountByDate = (startDate, endDate) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.count({ where: { createdAt: { gte: startDate, lt: endDate !== null && endDate !== void 0 ? endDate : new Date() } } });
});
exports.booksCountByDate = booksCountByDate;
const booksCountWStock0 = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.book.count({ where: { stock: 0 } });
});
exports.booksCountWStock0 = booksCountWStock0;
//# sourceMappingURL=book.repo.js.map