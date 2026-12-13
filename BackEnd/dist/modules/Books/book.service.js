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
const cloudinaryconfig_1 = __importDefault(require("../../config/cloudinaryconfig"));
const uploadToCloudinary_1 = require("../../utils/uploadToCloudinary");
const client_1 = require("../../generated/prisma/client");
const addBook_S = (body, file) => __awaiter(void 0, void 0, void 0, function* () {
    if (!file) {
        throw new errorClass_1.default("Book Cover Image Is Required", 400, responseStatus_1.responseStatus.FAILED);
    }
    const { title, author, slug, price, description, stock, pages, } = body;
    const bookCategory = yield (0, Category_repo_1.getCategory)(slug);
    if (!bookCategory) {
        throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const oldBook = yield (0, book_repo_1.findBookByName)(title);
    if (oldBook) {
        throw new errorClass_1.default("Book Already Exists", 400, responseStatus_1.responseStatus.FAILED);
    }
    const newBook = {
        title,
        author,
        categoryId: bookCategory.id,
        price: new client_1.Prisma.Decimal(price),
        description,
        stock: Number(stock),
        coverImage: "",
        pages: Number(pages),
        imagePublicId: "",
    };
    let uploadedImage;
    try {
        uploadedImage = yield (0, uploadToCloudinary_1.uploadToCloudinary)(file.buffer, "books");
        newBook.coverImage = uploadedImage.secure_url;
        newBook.imagePublicId = uploadedImage.public_id;
        const result = yield (0, book_repo_1.insertBook)(newBook);
        yield (0, invalidateCache_1.default)("books:list:");
        return result;
    }
    catch (error) {
        if (uploadedImage === null || uploadedImage === void 0 ? void 0 : uploadedImage.public_id) {
            yield cloudinaryconfig_1.default.uploader.destroy(uploadedImage.public_id);
        }
        throw error;
    }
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
        price: body.price != null
            ? new client_1.Prisma.Decimal(body.price)
            : book.price,
        description: (_b = body.description) !== null && _b !== void 0 ? _b : book.description,
        stock: body.stock != null
            ? Number(body.stock)
            : book.stock,
        coverImage: book.coverImage,
        pages: body.pages != null
            ? Number(body.pages)
            : book.pages,
        imagePublicId: (_c = book.imagePublicId) !== null && _c !== void 0 ? _c : "",
    };
    let uploadedImage;
    try {
        if (file) {
            uploadedImage = yield (0, uploadToCloudinary_1.uploadToCloudinary)(file.buffer, "books");
            newBook.coverImage = uploadedImage.secure_url;
            newBook.imagePublicId = uploadedImage.public_id;
        }
        const result = yield (0, book_repo_1.updateBook)(newBook, body.id);
        if (file && book.imagePublicId) {
            yield cloudinaryconfig_1.default.uploader.destroy(book.imagePublicId);
        }
        yield (0, invalidateCache_1.default)("books:list:");
        yield (0, invalidateCache_1.default)(`book:${body.id}`);
        return result;
    }
    catch (error) {
        if (uploadedImage === null || uploadedImage === void 0 ? void 0 : uploadedImage.public_id) {
            yield cloudinaryconfig_1.default.uploader.destroy(uploadedImage.public_id);
        }
        throw error;
    }
});
exports.editBook_S = editBook_S;
const deleteBook_S = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const book = yield (0, book_repo_1.findBookById)(id);
    if (!book) {
        throw new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    // Delete book from database first
    yield (0, book_repo_1.deleteBook)(id);
    // Delete image from Cloudinary
    if (book.imagePublicId) {
        yield cloudinaryconfig_1.default.uploader.destroy(book.imagePublicId);
    }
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
    const pageSize = query.pageSize ? parseInt(String(query.pageSize)) : 4;
    const currentPage = query.currentPage ? parseInt(String(query.currentPage)) : 1;
    const skip = (pageSize * (currentPage - 1));
    const filter = {};
    if (query.searchText) {
        const searchText = query.searchText;
        filter.OR = [{ title: { contains: searchText, mode: "insensitive" } }, { author: { contains: searchText, mode: "insensitive" } }, { description: { contains: searchText, mode: "insensitive" } }];
    }
    if (query.category) {
        const category = yield (0, Category_repo_1.getCategory)(query.category);
        if (!category) {
            throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
        }
        filter.categoryId = category.id;
    }
    if (query.minPrice || query.maxPrice) {
        filter.price = {};
        if (query.minPrice) {
            filter.price.gte = Number(query.minPrice);
        }
        if (query.maxPrice) {
            filter.price.lte = Number(query.maxPrice);
        }
    }
    let sort = [];
    switch (query.sort) {
        case "price-asc":
            sort = [{ price: "asc" }, { id: "asc" }];
            break;
        case "price-desc":
            sort = [{ price: "desc" }, { id: "desc" }];
            break;
        case "newest":
            sort = [{ createdAt: "desc" }, { id: "desc" }];
            break;
        case "oldest":
            sort = [{ createdAt: "asc" }, { id: "asc" }];
            break;
        case "title-asc":
            sort = [{ title: "asc" }, { id: "asc" }];
            break;
        default:
            sort = [{ createdAt: "desc" }, { id: "desc" }];
    }
    query.pageSize = pageSize;
    const cacheKey = `books:list:${currentPage}:${pageSize}:` +
        `${query.searchText || ""}:` +
        `${query.category || ""}:` +
        `${query.minPrice || ""}:` +
        `${query.maxPrice || ""}:` +
        `${query.sort || "newest"}`;
    // Check Redis
    const cached = yield redis_1.default.get(cacheKey);
    if (cached) {
        return typeof cached === "string"
            ? JSON.parse(cached)
            : cached;
    }
    const resultData = yield (0, book_repo_1.findBooks)(query, skip, filter, sort);
    const totalCount = yield (0, book_repo_1.getBooksCount)(filter);
    const result = {
        books: resultData,
        currentPage: query.currentPage ? parseInt(String(query.currentPage)) : 1,
        pageSize: query.pageSize ? query.pageSize : 4,
        totalPage: Math.ceil(totalCount / (query.pageSize ? query.pageSize : 4)),
        totalCount
    };
    yield redis_1.default.set(cacheKey, JSON.stringify(result), {
        ex: 60
    });
    return result;
});
exports.getBooks_S = getBooks_S;
//# sourceMappingURL=book.service.js.map