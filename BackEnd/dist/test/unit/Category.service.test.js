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
const Category_service_1 = require("../../modules/Categories/Category.service");
const { mockAddCategory, mockDeleteCategory, mockGetCategories, mockGetCategory, mockUpdateCategory, mockGetBooksbyCategory } = vitest_1.vi.hoisted(() => ({
    mockAddCategory: vitest_1.vi.fn(),
    mockDeleteCategory: vitest_1.vi.fn(),
    mockGetCategories: vitest_1.vi.fn(),
    mockGetCategory: vitest_1.vi.fn(),
    mockUpdateCategory: vitest_1.vi.fn(),
    mockGetBooksbyCategory: vitest_1.vi.fn()
}));
vitest_1.vi.mock("../../modules/Categories/Category.repo", () => ({
    addCategory: mockAddCategory,
    deleteCategory: mockDeleteCategory,
    getCategories: mockGetCategories,
    getCategory: mockGetCategory,
    updateCategory: mockUpdateCategory,
}));
vitest_1.vi.mock("../../modules/Books/book.repo", () => ({
    getBooksbyCategory: mockGetBooksbyCategory,
}));
(0, vitest_1.describe)("Category Service", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.describe)("addCategoryS", () => {
        (0, vitest_1.it)("should create a category with a generated slug", () => __awaiter(void 0, void 0, void 0, function* () {
            const category = {
                name: "Science Fiction",
            };
            const savedCategory = Object.assign(Object.assign({}, category), { slug: "science-fiction" });
            mockGetCategory.mockResolvedValue(null);
            mockAddCategory.mockResolvedValue(savedCategory);
            const result = yield (0, Category_service_1.addCategoryS)(category);
            (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("science-fiction");
            (0, vitest_1.expect)(mockAddCategory).toHaveBeenCalledWith({
                name: "Science Fiction",
                slug: "science-fiction",
            });
            (0, vitest_1.expect)(result).toEqual(savedCategory);
        }));
        (0, vitest_1.it)("should throw an error if the category already exists", () => __awaiter(void 0, void 0, void 0, function* () {
            const category = {
                name: "Science Fiction",
            };
            mockGetCategory.mockResolvedValue({
                name: "Science Fiction",
                slug: "science-fiction",
            });
            yield (0, vitest_1.expect)((0, Category_service_1.addCategoryS)(category)).rejects.toMatchObject({
                message: "Category Already Exist",
            });
            (0, vitest_1.expect)(mockAddCategory).not.toHaveBeenCalled();
        }));
    });
    (0, vitest_1.describe)("getCategoryS", () => {
        (0, vitest_1.it)("should return the category if it exists", () => __awaiter(void 0, void 0, void 0, function* () {
            const category = {
                name: "Science Fiction",
                slug: "science-fiction",
            };
            mockGetCategory.mockResolvedValue(category);
            const result = yield (0, Category_service_1.getCategoryS)("science-fiction");
            (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("science-fiction");
            (0, vitest_1.expect)(result).toEqual(category);
        }));
        (0, vitest_1.it)("should throw an error if the category does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetCategory.mockResolvedValue(null);
            yield (0, vitest_1.expect)((0, Category_service_1.getCategoryS)("unknown-category")).rejects.toMatchObject({
                message: "Category Not Found",
            });
            (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("unknown-category");
        }));
    });
    (0, vitest_1.describe)("getCategoriesS", () => {
        (0, vitest_1.it)("should return all categories with pagination", () => __awaiter(void 0, void 0, void 0, function* () {
            const query = {
                pageSize: "2",
                currentPage: "1",
            };
            const response = {
                categories: [
                    { name: "Science Fiction", slug: "science-fiction" },
                    { name: "History", slug: "history" },
                ],
                totalPages: 1,
            };
            mockGetCategories.mockResolvedValue(response);
            const result = yield (0, Category_service_1.getCategoriesS)(query);
            (0, vitest_1.expect)(mockGetCategories).toHaveBeenCalledOnce();
            (0, vitest_1.expect)(mockGetCategories).toHaveBeenCalledWith(0, 2);
            (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, response), { currentPage: 1 }));
        }));
        (0, vitest_1.it)("should use default pagination values if query is empty", () => __awaiter(void 0, void 0, void 0, function* () {
            const query = {};
            const response = {
                categories: [],
                totalPages: 0,
            };
            mockGetCategories.mockResolvedValue(response);
            const result = yield (0, Category_service_1.getCategoriesS)(query);
            (0, vitest_1.expect)(mockGetCategories).toHaveBeenCalledWith(0, 4);
            (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, response), { currentPage: 1 }));
        }));
        (0, vitest_1.it)("should calculate skip based on currentPage and pageSize", () => __awaiter(void 0, void 0, void 0, function* () {
            const query = {
                pageSize: "5",
                currentPage: "3",
            };
            mockGetCategories.mockResolvedValue({
                categories: [],
                totalPages: 0,
            });
            yield (0, Category_service_1.getCategoriesS)(query);
            (0, vitest_1.expect)(mockGetCategories).toHaveBeenCalledWith(10, 5);
        }));
        (0, vitest_1.it)("should use page 1 if currentPage is less than 1", () => __awaiter(void 0, void 0, void 0, function* () {
            const query = {
                pageSize: "5",
                currentPage: "0",
            };
            mockGetCategories.mockResolvedValue({
                categories: [],
                totalPages: 0,
            });
            const result = yield (0, Category_service_1.getCategoriesS)(query);
            (0, vitest_1.expect)(mockGetCategories).toHaveBeenCalledWith(0, 5);
            (0, vitest_1.expect)(result.currentPage).toBe(1);
        }));
    });
    (0, vitest_1.describe)("deleteCategoryS", () => {
        (0, vitest_1.it)("should throw an error if the category has books", () => __awaiter(void 0, void 0, void 0, function* () {
            const books = [
                { id: "book-1", title: "Book One" },
            ];
            mockGetBooksbyCategory.mockResolvedValue(books);
            yield (0, vitest_1.expect)((0, Category_service_1.deleteCategoryS)("category-1")).rejects.toMatchObject({
                message: "Category Has Products",
            });
            (0, vitest_1.expect)(mockGetBooksbyCategory).toHaveBeenCalledWith("category-1");
            (0, vitest_1.expect)(mockDeleteCategory).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should delete the category if it has no books", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetBooksbyCategory.mockResolvedValue([]);
            mockDeleteCategory.mockResolvedValue(undefined);
            yield (0, Category_service_1.deleteCategoryS)("category-1");
            (0, vitest_1.expect)(mockGetBooksbyCategory).toHaveBeenCalledWith("category-1");
            (0, vitest_1.expect)(mockDeleteCategory).toHaveBeenCalledWith("category-1");
        }));
    });
    (0, vitest_1.describe)("updateCategoryS", () => {
        (0, vitest_1.it)("should update the category if it exists", () => __awaiter(void 0, void 0, void 0, function* () {
            const existingCategory = {
                id: "category-1",
                name: "Science Fiction",
                slug: "science-fiction",
                description: "Old description",
            };
            const updatedCategory = Object.assign(Object.assign({}, existingCategory), { description: "New description" });
            mockGetCategory.mockResolvedValue(existingCategory);
            mockUpdateCategory.mockResolvedValue(updatedCategory);
            const result = yield (0, Category_service_1.updateCategoryS)("science-fiction", "New description");
            (0, vitest_1.expect)(mockGetCategory).toHaveBeenCalledWith("science-fiction");
            (0, vitest_1.expect)(mockUpdateCategory).toHaveBeenCalledWith("science-fiction", "New description");
            (0, vitest_1.expect)(result).toEqual(updatedCategory);
        }));
        (0, vitest_1.it)("should throw an error if the category does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockGetCategory.mockResolvedValue(null);
            yield (0, vitest_1.expect)((0, Category_service_1.updateCategoryS)("unknown-category", "New description")).rejects.toMatchObject({
                message: "Category Not Found"
            });
            (0, vitest_1.expect)(mockUpdateCategory).not.toHaveBeenCalled();
        }));
    });
});
//# sourceMappingURL=Category.service.test.js.map