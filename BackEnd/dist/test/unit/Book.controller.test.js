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
// Prepare mocks before mocking the service module
const { mockAddBookS, mockEditBookS, mockDeleteBookS, mockGetBookS, mockGetBooksS, } = vitest_1.vi.hoisted(() => ({
    mockAddBookS: vitest_1.vi.fn(),
    mockEditBookS: vitest_1.vi.fn(),
    mockDeleteBookS: vitest_1.vi.fn(),
    mockGetBookS: vitest_1.vi.fn(),
    mockGetBooksS: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Books/book.service", () => ({
    addBook_S: mockAddBookS,
    editBook_S: mockEditBookS,
    deleteBook_S: mockDeleteBookS,
    getBook_S: mockGetBookS,
    getBooks_S: mockGetBooksS,
}));
const book_controller_1 = require("../../modules/Books/book.controller");
(0, vitest_1.describe)("Book Controller", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            body: {},
            params: {},
            query: {},
            file: undefined,
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    // =========================
    // addBook_C
    // =========================
    (0, vitest_1.describe)("addBook_C", () => {
        (0, vitest_1.it)("should add a book successfully", () => __awaiter(void 0, void 0, void 0, function* () {
            const body = {
                title: "JavaScript Book",
                author: "John",
                price: "100",
                description: "A book about JavaScript",
                stock: "10",
                pages: "200",
                slug: "programming",
            };
            const file = {
                originalname: "book.jpg",
            };
            const serviceResult = {
                id: "1",
                title: "JavaScript Book",
            };
            req.body = body;
            req.file = file;
            mockAddBookS.mockResolvedValue(serviceResult);
            yield (0, book_controller_1.addBook_C)(req, res, next);
            (0, vitest_1.expect)(mockAddBookS).toHaveBeenCalledWith(body, file);
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Added Successfully",
                data: serviceResult,
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass the error to next if adding a book fails", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Failed to add book");
            mockAddBookS.mockRejectedValue(error);
            yield (0, book_controller_1.addBook_C)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
    });
    // =========================
    // updateBook_C
    // =========================
    (0, vitest_1.describe)("updateBook_C", () => {
        (0, vitest_1.it)("should update a book successfully", () => __awaiter(void 0, void 0, void 0, function* () {
            const body = {
                id: "1",
                title: "Updated Book",
            };
            const file = {
                originalname: "updated-book.jpg",
            };
            const serviceResult = {
                id: "1",
                title: "Updated Book",
            };
            req.body = body;
            req.file = file;
            mockEditBookS.mockResolvedValue(serviceResult);
            yield (0, book_controller_1.updateBook_C)(req, res, next);
            (0, vitest_1.expect)(mockEditBookS).toHaveBeenCalledWith(body, file);
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Updated Successfully",
                data: serviceResult,
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass the error to next if updating a book fails", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Failed to update book");
            mockEditBookS.mockRejectedValue(error);
            yield (0, book_controller_1.updateBook_C)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
    });
    // =========================
    // deleteBook_C
    // =========================
    (0, vitest_1.describe)("deleteBook_C", () => {
        (0, vitest_1.it)("should delete a book successfully", () => __awaiter(void 0, void 0, void 0, function* () {
            const serviceResult = undefined;
            req.params = { id: "1" };
            mockDeleteBookS.mockResolvedValue(serviceResult);
            yield (0, book_controller_1.deleteBook_C)(req, res, next);
            (0, vitest_1.expect)(mockDeleteBookS).toHaveBeenCalledWith("1");
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Deleted Successfully",
                data: serviceResult,
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass an error to next if id is missing", () => __awaiter(void 0, void 0, void 0, function* () {
            req.params = {};
            yield (0, book_controller_1.deleteBook_C)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
                message: "id is required",
            }));
            (0, vitest_1.expect)(mockDeleteBookS).not.toHaveBeenCalled();
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass the error to next if deleting a book fails", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Failed to delete book");
            req.params = { id: "1" };
            mockDeleteBookS.mockRejectedValue(error);
            yield (0, book_controller_1.deleteBook_C)(req, res, next);
            (0, vitest_1.expect)(mockDeleteBookS).toHaveBeenCalledWith("1");
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
    });
    // =========================
    // getBook_C
    // =========================
    (0, vitest_1.describe)("getBook_C", () => {
        (0, vitest_1.it)("should return a book successfully", () => __awaiter(void 0, void 0, void 0, function* () {
            const serviceResult = {
                book: {
                    id: "1",
                    title: "JavaScript Book",
                },
                bookReviews: [],
            };
            req.params = { id: "1" };
            mockGetBookS.mockResolvedValue(serviceResult);
            yield (0, book_controller_1.getBook_C)(req, res, next);
            (0, vitest_1.expect)(mockGetBookS).toHaveBeenCalledWith("1");
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Found Successfully",
                data: serviceResult,
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass an error to next if id is missing", () => __awaiter(void 0, void 0, void 0, function* () {
            req.params = {};
            yield (0, book_controller_1.getBook_C)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
                message: "id is required",
            }));
            (0, vitest_1.expect)(mockGetBookS).not.toHaveBeenCalled();
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass the error to next if getting a book fails", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Book Not Found");
            req.params = { id: "1" };
            mockGetBookS.mockRejectedValue(error);
            yield (0, book_controller_1.getBook_C)(req, res, next);
            (0, vitest_1.expect)(mockGetBookS).toHaveBeenCalledWith("1");
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
    });
    // =========================
    // getBooks_C
    // =========================
    (0, vitest_1.describe)("getBooks_C", () => {
        (0, vitest_1.it)("should return books successfully", () => __awaiter(void 0, void 0, void 0, function* () {
            const query = {
                currentPage: "1",
                pageSize: "10",
                searchText: "JavaScript",
            };
            const serviceResult = {
                books: [
                    {
                        id: "1",
                        title: "JavaScript Book",
                    },
                ],
                currentPage: 1,
                pageSize: 10,
                totalPage: 1,
                totalCount: 1,
            };
            req.query = query;
            mockGetBooksS.mockResolvedValue(serviceResult);
            yield (0, book_controller_1.getBooks_C)(req, res, next);
            (0, vitest_1.expect)(mockGetBooksS).toHaveBeenCalledWith(query);
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Books Found Successfully",
                data: serviceResult,
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass the error to next if getting books fails", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Failed to get books");
            mockGetBooksS.mockRejectedValue(error);
            yield (0, book_controller_1.getBooks_C)(req, res, next);
            (0, vitest_1.expect)(mockGetBooksS).toHaveBeenCalledWith(req.query);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
            (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
        }));
    });
});
//# sourceMappingURL=Book.controller.test.js.map