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
const Category_repo_1 = require("../../modules/Categories/Category.repo");
const MAX_PAGE_SIZE = 50;
const { mockCategory, mockPrisma } = vitest_1.vi.hoisted(() => ({
    mockCategory: {
        create: vitest_1.vi.fn(),
        findUnique: vitest_1.vi.fn(),
        findMany: vitest_1.vi.fn(),
        delete: vitest_1.vi.fn(),
        update: vitest_1.vi.fn(),
        count: vitest_1.vi.fn(),
    },
    mockPrisma: {
        $transaction: vitest_1.vi.fn()
    }
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        category: mockCategory,
        $transaction: mockPrisma.$transaction
    },
}));
(0, vitest_1.describe)("Category Repository", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    // describe("addCategory", () => {
    //   it("should create a category and return it", async () => {
    //     const category: categoryI = {
    //       name: "Science Fiction",
    //       description: "Science fiction books",
    //       slug: "science-fiction",
    //     };
    //     const createdCategory = {
    //       id: "category-1",
    //       ...category,
    //     };
    //     mockCategory.create.mockResolvedValue(createdCategory);
    //     const result = await addCategory(category);
    //     expect(mockCategory.create).toHaveBeenCalledWith({
    //       data: category,
    //     });
    //     expect(result).toEqual(createdCategory);
    //   });
    // });
    // describe("getCategory", () => {
    //   it("should find a category by slug and return it", async () => {
    //     const category = {
    //       id: "category-1",
    //       name: "Science Fiction",
    //       description: "Science fiction books",
    //       slug: "science-fiction",
    //     };
    //     mockCategory.findUnique.mockResolvedValue(category);
    //     const result = await getCategory("science-fiction");
    //     expect(mockCategory.findUnique).toHaveBeenCalledWith({
    //       where: { slug: "science-fiction" },
    //     });
    //     expect(result).toEqual(category);
    //   });
    //   it("should return null if the category does not exist", async () => {
    //     mockCategory.findUnique.mockResolvedValue(null);
    //     const result = await getCategory("unknown-category");
    //     expect(result).toBeNull();
    //   });
    // });
    (0, vitest_1.describe)("getCategories", () => {
        (0, vitest_1.beforeEach)(() => {
            mockPrisma.$transaction.mockImplementation((queries) => __awaiter(void 0, void 0, void 0, function* () { return Promise.all(queries); }));
        });
        (0, vitest_1.it)("should return categories with pagination metadata", () => __awaiter(void 0, void 0, void 0, function* () {
            const categories = [
                {
                    id: "category-1",
                    name: "Science Fiction",
                    description: "Science fiction books",
                    slug: "science-fiction",
                },
                {
                    id: "category-2",
                    name: "Fantasy",
                    description: "Fantasy books",
                    slug: "fantasy",
                },
            ];
            mockCategory.findMany.mockResolvedValue(categories);
            mockCategory.count.mockResolvedValue(2);
            const result = yield (0, Category_repo_1.getCategories)();
            (0, vitest_1.expect)(mockCategory.findMany).toHaveBeenCalledWith({
                skip: 0,
                take: 10,
            });
            (0, vitest_1.expect)(mockCategory.count).toHaveBeenCalledOnce();
            (0, vitest_1.expect)(result).toEqual({
                categories,
                totalCount: 2,
                totalPages: 1,
            });
        }));
        (0, vitest_1.it)("should return empty categories if none exist", () => __awaiter(void 0, void 0, void 0, function* () {
            mockCategory.findMany.mockResolvedValue([]);
            mockCategory.count.mockResolvedValue(0);
            const result = yield (0, Category_repo_1.getCategories)();
            (0, vitest_1.expect)(result).toEqual({
                categories: [],
                totalCount: 0,
                totalPages: 0,
            });
        }));
        (0, vitest_1.it)("should apply skip and pageSize correctly", () => __awaiter(void 0, void 0, void 0, function* () {
            mockCategory.findMany.mockResolvedValue([]);
            mockCategory.count.mockResolvedValue(25);
            const result = yield (0, Category_repo_1.getCategories)(10, 5);
            (0, vitest_1.expect)(mockCategory.findMany).toHaveBeenCalledWith({
                skip: 10,
                take: 5,
            });
            (0, vitest_1.expect)(result.totalPages).toBe(5);
        }));
        (0, vitest_1.it)("should limit pageSize to MAX_PAGE_SIZE", () => __awaiter(void 0, void 0, void 0, function* () {
            mockCategory.findMany.mockResolvedValue([]);
            mockCategory.count.mockResolvedValue(100);
            yield (0, Category_repo_1.getCategories)(0, 1000);
            (0, vitest_1.expect)(mockCategory.findMany).toHaveBeenCalledWith({
                skip: 0,
                take: MAX_PAGE_SIZE,
            });
        }));
        (0, vitest_1.it)("should use minimum pageSize of 1", () => __awaiter(void 0, void 0, void 0, function* () {
            mockCategory.findMany.mockResolvedValue([]);
            mockCategory.count.mockResolvedValue(5);
            yield (0, Category_repo_1.getCategories)(0, 0);
            (0, vitest_1.expect)(mockCategory.findMany).toHaveBeenCalledWith({
                skip: 0,
                take: 1,
            });
        }));
    });
    (0, vitest_1.describe)("deleteCategory", () => {
        (0, vitest_1.it)("should delete a category by id and return the deleted category", () => __awaiter(void 0, void 0, void 0, function* () {
            const deletedCategory = {
                id: "category-1",
                name: "Science Fiction",
                description: "Science fiction books",
                slug: "science-fiction",
            };
            mockCategory.delete.mockResolvedValue(deletedCategory);
            const result = yield (0, Category_repo_1.deleteCategory)("category-1");
            (0, vitest_1.expect)(mockCategory.delete).toHaveBeenCalledWith({
                where: { id: "category-1" },
            });
            (0, vitest_1.expect)(result).toEqual(deletedCategory);
        }));
    });
    (0, vitest_1.describe)("updateCategory", () => {
        (0, vitest_1.it)("should update a category description and return the updated category", () => __awaiter(void 0, void 0, void 0, function* () {
            const updatedCategory = {
                id: "category-1",
                name: "Science Fiction",
                description: "Updated description",
                slug: "science-fiction",
            };
            mockCategory.update.mockResolvedValue(updatedCategory);
            const result = yield (0, Category_repo_1.updateCategory)("science-fiction", "Updated description");
            (0, vitest_1.expect)(mockCategory.update).toHaveBeenCalledWith({
                where: { slug: "science-fiction" },
                data: { description: "Updated description" },
            });
            (0, vitest_1.expect)(result).toEqual(updatedCategory);
        }));
    });
});
//# sourceMappingURL=Category.repo.test.js.map