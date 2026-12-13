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
const book_service_1 = require("../../modules/Books/book.service");
const client_1 = require("../../generated/prisma/client");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
// ==========================================
// MOCKS
// ==========================================
const { mockGetCategory, mockFindBookByName, mockInsertBook, mockFindBookById, mockUpdateBook, mockDeleteBook, mockFindBooks, mockGetBooksCount, mockGetBookReviews, mockRedisGet, mockRedisSet, mockInvalidateCache, mockUploadToCloudinary, mockCloudinaryDestroy, } = vitest_1.vi.hoisted(() => ({
    mockGetCategory: vitest_1.vi.fn(),
    mockFindBookByName: vitest_1.vi.fn(),
    mockInsertBook: vitest_1.vi.fn(),
    mockFindBookById: vitest_1.vi.fn(),
    mockUpdateBook: vitest_1.vi.fn(),
    mockDeleteBook: vitest_1.vi.fn(),
    mockFindBooks: vitest_1.vi.fn(),
    mockGetBooksCount: vitest_1.vi.fn(),
    mockGetBookReviews: vitest_1.vi.fn(),
    mockRedisGet: vitest_1.vi.fn(),
    mockRedisSet: vitest_1.vi.fn(),
    mockInvalidateCache: vitest_1.vi.fn(),
    mockUploadToCloudinary: vitest_1.vi.fn(),
    mockCloudinaryDestroy: vitest_1.vi.fn(),
}));
// Repositories
vitest_1.vi.mock("../../modules/Categories/Category.repo", () => ({
    getCategory: mockGetCategory,
}));
vitest_1.vi.mock("../../modules/Books/book.repo", () => ({
    findBookByName: mockFindBookByName,
    insertBook: mockInsertBook,
    findBookById: mockFindBookById,
    updateBook: mockUpdateBook,
    deleteBook: mockDeleteBook,
    findBooks: mockFindBooks,
    getBooksCount: mockGetBooksCount,
}));
vitest_1.vi.mock("../../modules/Reviews/review.repo", () => ({
    getBookReviews: mockGetBookReviews,
}));
// Redis
vitest_1.vi.mock("../../config/redis", () => ({
    default: {
        get: mockRedisGet,
        set: mockRedisSet,
    },
}));
// Cache invalidation
vitest_1.vi.mock("../../utils/invalidateCache", () => ({
    default: mockInvalidateCache,
}));
// Cloudinary upload
vitest_1.vi.mock("../../utils/uploadToCloudinary", () => ({
    uploadToCloudinary: mockUploadToCloudinary,
}));
vitest_1.vi.mock("../../config/cloudinaryconfig", () => ({
    default: {
        uploader: {
            destroy: mockCloudinaryDestroy,
        },
    },
}));
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
const existingBook = {
    id: "1",
    title: "Old Book",
    author: "Old Author",
    categoryId: "category-1",
    price: new client_1.Prisma.Decimal(100),
    description: "Old description",
    stock: 10,
    coverImage: "https://example.com/old-book.jpg",
    imagePublicId: "books/old-book",
    pages: 100,
};
const existingBookWMoreInfo = Object.assign(Object.assign({}, existingBook), { category: {
        id: "category-1",
        name: "Science Fiction",
        slug: "science-fiction",
    }, rate: { average: 0, count: 0 } });
const bookReviews = [
    {
        id: "1",
        bookId: "1",
        userId: "1",
        rating: 5,
        review: "Great book!",
    },
];
const mockBooks = [
    {
        id: "1",
        title: "Book One",
        author: "Author One",
        price: 100,
        description: "First book",
        stock: 10,
        categoryId: "category-1",
        category: {
            id: "category-1",
            name: "Science Fiction",
            slug: "science-fiction",
        },
    },
    {
        id: "2",
        title: "Book Two",
        author: "Author Two",
        price: 200,
        description: "Second book",
        stock: 5,
        categoryId: "category-1",
        category: {
            id: "category-1",
            name: "Science Fiction",
            slug: "science-fiction",
        },
    },
];
const category = {
    id: "category-1",
    name: "Programming",
    slug: "programming",
};
const existingBookWithoutImage = Object.assign(Object.assign({}, existingBook), { coverImage: "", imagePublicId: "" });
const uploadedImage = {
    secure_url: "https://example.com/book.jpg",
    public_id: "books/book-1",
};
const newUploadedImage = {
    secure_url: "https://example.com/new-book.jpg",
    public_id: "books/new-book-1",
};
const file = {
    buffer: Buffer.from("fake image"),
};
(0, vitest_1.describe)("getBook_S", () => {
    const cachedData = {
        book: existingBookWMoreInfo,
        bookReviews,
    };
    (0, vitest_1.it)("should return the book and reviews from cache", () => __awaiter(void 0, void 0, void 0, function* () {
        mockRedisGet.mockResolvedValue(cachedData);
        const result = yield (0, book_service_1.getBook_S)("1");
        (0, vitest_1.expect)(result).toEqual(cachedData);
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("book:1");
        (0, vitest_1.expect)(mockFindBookById).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockGetBookReviews).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRedisSet).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should parse cached JSON string", () => __awaiter(void 0, void 0, void 0, function* () {
        mockRedisGet.mockResolvedValue(JSON.stringify(cachedData));
        const result = yield (0, book_service_1.getBook_S)("1");
        (0, vitest_1.expect)(result).toEqual(JSON.parse(JSON.stringify(cachedData)));
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("book:1");
    }));
    (0, vitest_1.it)("should throw an error if the book does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(null);
        mockRedisGet.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.getBook_S)("1")).rejects.toThrow(new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("book:1");
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockGetBookReviews).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRedisSet).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should return the book and reviews from the database and cache the result", () => __awaiter(void 0, void 0, void 0, function* () {
        mockRedisGet.mockResolvedValue(null);
        mockFindBookById.mockResolvedValue(existingBookWMoreInfo);
        mockGetBookReviews.mockResolvedValue(bookReviews);
        const result = yield (0, book_service_1.getBook_S)("1");
        (0, vitest_1.expect)(result).toEqual(cachedData);
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("book:1");
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockGetBookReviews).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockRedisSet).toHaveBeenCalledWith("book:1", JSON.stringify(result), { ex: 300 });
    }));
});
(0, vitest_1.describe)("getBooks_S", () => {
    (0, vitest_1.beforeEach)(() => {
        mockRedisGet.mockResolvedValue(null);
        mockFindBooks.mockResolvedValue(mockBooks);
        mockGetBooksCount.mockResolvedValue(20);
    });
    (0, vitest_1.it)("should return books with default pagination and sorting", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, book_service_1.getBooks_S)({});
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith({});
        (0, vitest_1.expect)(result).toEqual({
            books: mockBooks,
            currentPage: 1,
            pageSize: 4,
            totalPage: 5,
            totalCount: 20,
        });
        (0, vitest_1.expect)(mockRedisSet).toHaveBeenCalledWith("books:list:1:4:::::newest", JSON.stringify(result), { ex: 60 });
    }));
    (0, vitest_1.it)("should apply custom pagination", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, book_service_1.getBooks_S)({
            currentPage: 3,
            pageSize: 5,
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 5,
        }), 10, {}, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(result).toEqual({
            books: mockBooks,
            currentPage: 3,
            pageSize: 5,
            totalPage: 4,
            totalCount: 20,
        });
    }));
    (0, vitest_1.it)("should filter books by search text", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            searchText: "JavaScript",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {
            OR: [
                {
                    title: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    author: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    description: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
            ],
        }, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith({
            OR: [
                {
                    title: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    author: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    description: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
            ],
        });
    }));
    // ----------------------------------------
    // CATEGORY
    // ----------------------------------------
    (0, vitest_1.it)("should filter books by category", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        yield (0, book_service_1.getBooks_S)({
            category: "programming",
        });
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("programming");
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {
            categoryId: category.id,
        }, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith({
            categoryId: category.id,
        });
    }));
    (0, vitest_1.it)("should throw an error if the category does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.getBooks_S)({
            category: "unknown-category",
        })).rejects.toThrow(new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("unknown-category");
        (0, vitest_1.expect)(mockFindBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockGetBooksCount).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRedisSet).not.toHaveBeenCalled();
    }));
    // ----------------------------------------
    // PRICE FILTERS
    // ----------------------------------------
    (0, vitest_1.it)("should filter books by minimum and maximum price", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            minPrice: 100,
            maxPrice: 500,
        });
        const expectedFilter = {
            price: {
                gte: 100,
                lte: 500,
            },
        };
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, expectedFilter, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith(expectedFilter);
    }));
    (0, vitest_1.it)("should filter books by minimum price only", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            minPrice: 100,
        });
        const expectedFilter = {
            price: {
                gte: 100,
            },
        };
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, expectedFilter, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith(expectedFilter);
    }));
    (0, vitest_1.it)("should filter books by maximum price only", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            maxPrice: 500,
        });
        const expectedFilter = {
            price: {
                lte: 500,
            },
        };
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, expectedFilter, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith(expectedFilter);
    }));
    // ----------------------------------------
    // SORTING
    // ----------------------------------------
    (0, vitest_1.it)("should sort books by price ascending", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "price-asc",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ price: "asc" }, { id: "asc" }]);
    }));
    (0, vitest_1.it)("should sort books by price descending", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "price-desc",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ price: "desc" }, { id: "desc" }]);
    }));
    (0, vitest_1.it)("should sort books by newest", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "newest",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("books:list:1:4:::::newest");
    }));
    (0, vitest_1.it)("should sort books by oldest", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "oldest",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ createdAt: "asc" }, { id: "asc" }]);
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("books:list:1:4:::::oldest");
    }));
    (0, vitest_1.it)("should sort books by title ascending", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "title-asc",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ title: "asc" }, { id: "asc" }]);
    }));
    (0, vitest_1.it)("should use default sorting for an unknown sort value", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, book_service_1.getBooks_S)({
            sort: "invalid-sort",
        });
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, {}, [{ createdAt: "desc" }, { id: "desc" }]);
    }));
    // ----------------------------------------
    // REDIS CACHE
    // ----------------------------------------
    (0, vitest_1.it)("should return cached books without querying the database", () => __awaiter(void 0, void 0, void 0, function* () {
        const cachedData = {
            books: mockBooks,
            currentPage: 1,
            pageSize: 4,
            totalPage: 5,
            totalCount: 20,
        };
        mockRedisGet.mockResolvedValue(cachedData);
        const result = yield (0, book_service_1.getBooks_S)({});
        (0, vitest_1.expect)(mockRedisGet).toHaveBeenCalledWith("books:list:1:4:::::newest");
        (0, vitest_1.expect)(result).toEqual(cachedData);
        (0, vitest_1.expect)(mockFindBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockGetBooksCount).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRedisSet).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should parse cached JSON string", () => __awaiter(void 0, void 0, void 0, function* () {
        const cachedData = {
            books: mockBooks,
            currentPage: 1,
            pageSize: 4,
            totalPage: 5,
            totalCount: 20,
        };
        mockRedisGet.mockResolvedValue(JSON.stringify(cachedData));
        const result = yield (0, book_service_1.getBooks_S)({});
        (0, vitest_1.expect)(result).toEqual(cachedData);
        (0, vitest_1.expect)(mockFindBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockGetBooksCount).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRedisSet).not.toHaveBeenCalled();
    }));
    // ----------------------------------------
    // EMPTY RESULTS
    // ----------------------------------------
    (0, vitest_1.it)("should return empty books when no books are found", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBooks.mockResolvedValue([]);
        mockGetBooksCount.mockResolvedValue(0);
        const result = yield (0, book_service_1.getBooks_S)({});
        (0, vitest_1.expect)(result).toEqual({
            books: [],
            currentPage: 1,
            pageSize: 4,
            totalPage: 0,
            totalCount: 0,
        });
        (0, vitest_1.expect)(mockRedisSet).toHaveBeenCalledWith("books:list:1:4:::::newest", JSON.stringify(result), { ex: 60 });
    }));
    (0, vitest_1.it)("should return zero total pages when the total count is zero", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBooks.mockResolvedValue([]);
        mockGetBooksCount.mockResolvedValue(0);
        const result = yield (0, book_service_1.getBooks_S)({
            currentPage: 2,
            pageSize: 5,
        });
        (0, vitest_1.expect)(result.totalPage).toBe(0);
        (0, vitest_1.expect)(result.totalCount).toBe(0);
        (0, vitest_1.expect)(result.currentPage).toBe(2);
        (0, vitest_1.expect)(result.pageSize).toBe(5);
    }));
    // ----------------------------------------
    // COMBINED FILTERS
    // ----------------------------------------
    (0, vitest_1.it)("should apply search, category and price filters together", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        yield (0, book_service_1.getBooks_S)({
            searchText: "JavaScript",
            category: "programming",
            minPrice: 100,
            maxPrice: 500,
        });
        const expectedFilter = {
            OR: [
                {
                    title: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    author: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
                {
                    description: {
                        contains: "JavaScript",
                        mode: "insensitive",
                    },
                },
            ],
            categoryId: "category-1",
            price: {
                gte: 100,
                lte: 500,
            },
        };
        (0, vitest_1.expect)(mockFindBooks).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            pageSize: 4,
        }), 0, expectedFilter, [{ createdAt: "desc" }, { id: "desc" }]);
        (0, vitest_1.expect)(mockGetBooksCount).toHaveBeenCalledWith(expectedFilter);
    }));
});
(0, vitest_1.describe)("deleteBook_S", () => {
    (0, vitest_1.it)("should throw an error if the book does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.deleteBook_S)("1")).rejects.toThrow(new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockDeleteBook).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInvalidateCache).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should delete the book and its image successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        yield (0, book_service_1.deleteBook_S)("1");
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockDeleteBook).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockCloudinaryDestroy).toHaveBeenCalledWith(existingBook.imagePublicId);
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("book:1");
    }));
    (0, vitest_1.it)("should delete the book without deleting an image if imagePublicId is empty", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBookWithoutImage);
        yield (0, book_service_1.deleteBook_S)("1");
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockDeleteBook).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("book:1");
    }));
});
(0, vitest_1.describe)('addBook_S', () => {
    const body = {
        title: "Clean Code",
        author: "Robert C. Martin",
        slug: "programming",
        price: new client_1.Prisma.Decimal(100),
        description: "A programming book",
        stock: 10,
        pages: 300,
        coverImage: ""
    };
    const bodyWithImage = Object.assign(Object.assign({}, body), { coverImage: "image.png" });
    const createdBook = {
        id: "book-1",
        title: body.title,
        author: body.author,
        categoryId: category.id,
        price: 100,
        description: body.description,
        stock: 10,
        coverImage: uploadedImage.secure_url,
        pages: 300,
        imagePublicId: uploadedImage.public_id,
    };
    (0, vitest_1.it)("should throw an error if no image is provided", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, vitest_1.expect)((0, book_service_1.addBook_S)(body)).rejects.toThrow(new errorClass_1.default("Book Cover Image Is Required", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockGetCategory).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockFindBookByName).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInsertBook).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the category does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.addBook_S)(body, file)).rejects.toThrow("Category Not Found");
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith(body.slug);
        (0, vitest_1.expect)(mockFindBookByName).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInsertBook).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the book already exists", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        mockFindBookByName.mockResolvedValue(existingBook);
        yield (0, vitest_1.expect)((0, book_service_1.addBook_S)(bodyWithImage, file)).rejects.toThrow(new errorClass_1.default("Book Already Exists", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInsertBook).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInvalidateCache).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should upload the image and create the book successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        mockFindBookByName.mockResolvedValue(null);
        mockUploadToCloudinary.mockResolvedValue(uploadedImage);
        mockInsertBook.mockResolvedValue(createdBook);
        const result = yield (0, book_service_1.addBook_S)(body, file);
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith(body.slug);
        (0, vitest_1.expect)(mockFindBookByName).toHaveBeenCalledWith(body.title);
        (0, vitest_1.expect)(mockUploadToCloudinary).toHaveBeenCalledWith(file.buffer, "books");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
        (0, vitest_1.expect)(result).toEqual(createdBook);
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInsertBook).toHaveBeenCalledWith({
            title: body.title,
            author: body.author,
            categoryId: category.id,
            price: new client_1.Prisma.Decimal(body.price),
            description: body.description,
            stock: 10,
            coverImage: uploadedImage.secure_url,
            pages: 300,
            imagePublicId: uploadedImage.public_id,
        });
    }));
    (0, vitest_1.it)("should throw an error if image upload fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        mockFindBookByName.mockResolvedValue(null);
        mockUploadToCloudinary.mockRejectedValue(new Error("Cloudinary upload failed"));
        yield (0, vitest_1.expect)((0, book_service_1.addBook_S)(body, file)).rejects.toThrow("Cloudinary upload failed");
        (0, vitest_1.expect)(mockInsertBook).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInvalidateCache).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should delete the uploaded image if database insertion fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCategory.mockResolvedValue(category);
        mockFindBookByName.mockResolvedValue(null);
        mockUploadToCloudinary.mockResolvedValue(uploadedImage);
        mockInsertBook.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, book_service_1.addBook_S)(body, file)).rejects.toThrow("Database error");
        (0, vitest_1.expect)(mockCloudinaryDestroy).toHaveBeenCalledWith(uploadedImage.public_id);
        (0, vitest_1.expect)(mockInvalidateCache).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("editBook_S", () => {
    const body = {
        id: "1",
        title: "Updated Book",
        author: "Updated Author",
        price: new client_1.Prisma.Decimal(150),
        description: "Updated description",
        stock: 20,
        pages: 200,
        slug: "programming",
    };
    (0, vitest_1.it)("should throw an error if the book does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.editBook_S)(body, file)).rejects.toThrow(new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockGetCategory).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUpdateBook).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the category does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        mockGetCategory.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, book_service_1.editBook_S)(body, file)).rejects.toThrow(new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED));
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("programming");
        (0, vitest_1.expect)(mockUpdateBook).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the book has no old image and no new image is provided", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBookWithoutImage);
        mockGetCategory.mockResolvedValue(category);
        yield (0, vitest_1.expect)((0, book_service_1.editBook_S)(body)).rejects.toThrow("Book Cover Image Is Required");
        (0, vitest_1.expect)(mockUpdateBook).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should update the book successfully with a new image", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        mockGetCategory.mockResolvedValue(category);
        mockUploadToCloudinary.mockResolvedValue(uploadedImage);
        const updatedBook = Object.assign(Object.assign({}, existingBook), { author: "Updated Author", price: new client_1.Prisma.Decimal(150), description: "Updated description", stock: 20, coverImage: uploadedImage.secure_url, imagePublicId: uploadedImage.public_id, pages: 200 });
        mockUpdateBook.mockResolvedValue(updatedBook);
        const result = yield (0, book_service_1.editBook_S)(body, file);
        (0, vitest_1.expect)(mockFindBookById).toHaveBeenCalledWith("1");
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("programming");
        (0, vitest_1.expect)(mockUploadToCloudinary).toHaveBeenCalledWith(file.buffer, "books");
        const expectedUpdatedData = {
            title: "Old Book",
            author: "Updated Author",
            categoryId: "category-1",
            description: "Updated description",
            price: new client_1.Prisma.Decimal(150),
            stock: 20,
            coverImage: uploadedImage.secure_url,
            imagePublicId: uploadedImage.public_id,
            pages: 200,
        };
        (0, vitest_1.expect)(mockUpdateBook).toHaveBeenCalledWith(expectedUpdatedData, "1");
        // Old image should be deleted after successful update.
        (0, vitest_1.expect)(mockCloudinaryDestroy).toHaveBeenCalledWith("books/old-book");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("book:1");
        (0, vitest_1.expect)(result).toEqual(updatedBook);
    }));
    (0, vitest_1.it)("should update the book without uploading a new image", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        const updatedBook = Object.assign(Object.assign({}, existingBook), { author: "Updated Author" });
        mockUpdateBook.mockResolvedValue(updatedBook);
        const result = yield (0, book_service_1.editBook_S)({
            id: "1",
            author: "Updated Author",
        });
        (0, vitest_1.expect)(mockUploadToCloudinary).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUpdateBook).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            title: "Old Book",
            author: "Updated Author",
            coverImage: existingBook.coverImage,
            imagePublicId: existingBook.imagePublicId,
            categoryId: existingBook.categoryId,
        }), "1");
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
        (0, vitest_1.expect)(mockInvalidateCache).toHaveBeenCalledWith("book:1");
        (0, vitest_1.expect)(result).toEqual(updatedBook);
    }));
    (0, vitest_1.it)("should preserve existing values when optional fields are not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        mockUpdateBook.mockResolvedValue(existingBook);
        yield (0, book_service_1.editBook_S)({
            id: "1",
        });
        const updateData = {
            title: existingBook.title,
            author: existingBook.author,
            categoryId: existingBook.categoryId,
            description: existingBook.description,
            price: new client_1.Prisma.Decimal(existingBook.price),
            stock: existingBook.stock,
            coverImage: existingBook.coverImage,
            imagePublicId: existingBook.imagePublicId,
            pages: existingBook.pages,
        };
        (0, vitest_1.expect)(mockUpdateBook).toHaveBeenCalledWith(updateData, "1");
    }));
    (0, vitest_1.it)("should update the category only when a new slug is provided", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        mockGetCategory.mockResolvedValue(Object.assign(Object.assign({}, category), { id: "category-2" }));
        mockUpdateBook.mockResolvedValue(Object.assign(Object.assign({}, existingBook), { categoryId: "category-2" }));
        yield (0, book_service_1.editBook_S)({
            id: "1",
            slug: "programming",
        });
        (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("programming");
        (0, vitest_1.expect)(mockUpdateBook).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            categoryId: "category-2",
        }), "1");
    }));
    (0, vitest_1.it)("should delete the newly uploaded image if database update fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindBookById.mockResolvedValue(existingBook);
        mockGetCategory.mockResolvedValue(category);
        mockUploadToCloudinary.mockResolvedValue(newUploadedImage);
        mockUpdateBook.mockRejectedValue(new Error("Database update failed"));
        yield (0, vitest_1.expect)((0, book_service_1.editBook_S)(body, file)).rejects.toThrow("Database update failed");
        (0, vitest_1.expect)(mockCloudinaryDestroy).toHaveBeenCalledWith(newUploadedImage.public_id);
        (0, vitest_1.expect)(mockCloudinaryDestroy).not.toHaveBeenCalledWith(existingBook.imagePublicId);
        (0, vitest_1.expect)(mockInvalidateCache).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=Book.service.test.js.map