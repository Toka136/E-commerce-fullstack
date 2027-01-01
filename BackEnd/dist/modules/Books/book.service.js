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
exports.getBooks_S = exports.getBook_S = exports.deleteBook_S = exports.editBook_S = exports.addBook_S = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const book_repo_1 = require("./book.repo");
const Category_repo_1 = require("../Categories/Category.repo");
const review_repo_1 = require("../Reviews/review.repo");
const redis_1 = __importDefault(require("../../config/redis"));
const invalidateCache_1 = __importDefault(require("../../utils/invalidateCache"));
const client_1 = require("../../generated/prisma/client");
const imageStorage_1 = require("../../utils/imageStorage");
const getBookUtils_1 = require("./utils/getBookUtils");
const addBook_S = (body, file) => __awaiter(void 0, void 0, void 0, function* () {
    if (!file) {
        throw new errorClass_1.default("Book Cover Image Is Required", 400, responseStatus_1.responseStatus.FAILED);
    }
    const bookCategory = yield (0, Category_repo_1.getCategory)(body.slug);
    if (!bookCategory) {
        throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (yield (0, book_repo_1.findBookByName)(body.title)) {
        throw new errorClass_1.default("Book Already Exists", 400, responseStatus_1.responseStatus.FAILED);
    }
    const image = yield (0, imageStorage_1.uploadImage)(file, "books");
    let result;
    try {
        result = yield (0, book_repo_1.insertBook)({
            title: body.title,
            author: body.author,
            categoryId: bookCategory.id,
            price: new client_1.Prisma.Decimal(body.price),
            description: body.description,
            stock: Number(body.stock),
            pages: Number(body.pages),
            coverImage: image.url,
            imagePublicId: image.publicId,
        });
    }
    catch (err) {
        yield (0, imageStorage_1.deleteImage)(image.publicId);
        throw err;
    }
    yield (0, invalidateCache_1.default)("books:list:");
    return result;
});
exports.addBook_S = addBook_S;
const editBook_S = (body, file) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    const book = yield (0, book_repo_1.findBookById)(body.id);
    if (!book) {
        throw new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    let bookCategory = book.categoryId;
    if (body.slug) {
        const category = yield (0, Category_repo_1.getCategory)(body.slug);
        if (!category) {
            throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
        }
        bookCategory = category.id;
    }
    if (!file && !book.coverImage) {
        throw new errorClass_1.default("Book Cover Image Is Required", 400, responseStatus_1.responseStatus.FAILED);
    }
    const newBook = {
        title: book.title,
        author: (_a = body.author) !== null && _a !== void 0 ? _a : book.author,
        categoryId: bookCategory,
        price: body.price != null ? new client_1.Prisma.Decimal(body.price) : book.price,
        description: (_b = body.description) !== null && _b !== void 0 ? _b : book.description,
        stock: body.stock != null ? Number(body.stock) : book.stock,
        coverImage: book.coverImage,
        pages: body.pages != null ? Number(body.pages) : book.pages,
        imagePublicId: (_c = book.imagePublicId) !== null && _c !== void 0 ? _c : "",
    };
    const image = file ? yield (0, imageStorage_1.uploadImage)(file, "books") : undefined;
    if (image) {
        newBook.coverImage = image.url;
        newBook.imagePublicId = image.publicId;
    }
    let result;
    try {
        result = yield (0, book_repo_1.updateBook)(newBook, body.id);
    }
    catch (err) {
        yield (0, imageStorage_1.deleteImage)(image === null || image === void 0 ? void 0 : image.publicId);
        throw err;
    }
    if (image)
        yield (0, imageStorage_1.deleteImage)(book.imagePublicId);
    yield (0, invalidateCache_1.default)("books:list:");
    yield (0, invalidateCache_1.default)(`book:${body.id}`);
    return result;
});
exports.editBook_S = editBook_S;
const deleteBook_S = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const book = yield (0, book_repo_1.findBookById)(id);
    if (!book) {
        throw new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    yield (0, book_repo_1.deleteBook)(id);
    yield (0, imageStorage_1.deleteImage)(book.imagePublicId);
    yield (0, invalidateCache_1.default)("books:list:");
    yield (0, invalidateCache_1.default)(`book:${id}`);
});
exports.deleteBook_S = deleteBook_S;
const getBook_S = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const cachKey = `book:${id}`;
    const cachedBook = yield redis_1.default.get(cachKey);
    if (cachedBook) {
        return typeof cachedBook === "string"
            ? JSON.parse(cachedBook)
            : cachedBook;
    }
    const book = yield (0, book_repo_1.findBookById)(id);
    if (!book) {
        throw new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const bookReviews = yield (0, review_repo_1.getBookReviews)(id);
    const data = { book, bookReviews };
    yield redis_1.default.set(cachKey, JSON.stringify(data), { ex: 300 });
    return data;
});
exports.getBook_S = getBook_S;
const getBooks_S = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const { pageSize, currentPage, skip } = (0, getBookUtils_1.parsePagination)(query);
    const sortKey = query.sort && query.sort in getBookUtils_1.SORTS ? query.sort : getBookUtils_1.DEFAULT_SORT;
    const cacheKey = (0, getBookUtils_1.buildCacheKey)(query, currentPage, pageSize, sortKey);
    const cached = yield redis_1.default.get(cacheKey);
    if (cached) {
        return typeof cached === "string" ? JSON.parse(cached) : cached;
    }
    const filter = yield (0, getBookUtils_1.buildBookFilter)(query);
    const [books, totalCount] = yield Promise.all([
        (0, book_repo_1.findBooks)(skip, pageSize, filter, getBookUtils_1.SORTS[sortKey]),
        (0, book_repo_1.getBooksCount)(filter),
    ]);
    const result = {
        books,
        currentPage,
        pageSize,
        totalPage: Math.ceil(totalCount / pageSize),
        totalCount,
    };
    yield redis_1.default.set(cacheKey, JSON.stringify(result), { ex: 60 });
    return result;
});
exports.getBooks_S = getBooks_S;
//# sourceMappingURL=book.service.js.map