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
const Category_controller_1 = require("../../modules/Categories/Category.controller");
const responseStatus_1 = require("../../utils/responseStatus");
vitest_1.vi.mock("../../modules/categories/Category.service", () => ({
    addCategoryS: vitest_1.vi.fn(),
    deleteCategoryS: vitest_1.vi.fn(),
    getCategoriesS: vitest_1.vi.fn(),
    getCategoryS: vitest_1.vi.fn(),
    updateCategoryS: vitest_1.vi.fn(),
}));
(0, vitest_1.describe)("addCategoryC", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            body: {
                name: "Science Fiction",
                description: "Science fiction books",
            },
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.it)("should add a category and return success response", () => __awaiter(void 0, void 0, void 0, function* () {
        const newCategory = {
            id: "category-1",
            name: "Science Fiction",
            description: "Science fiction books",
            slug: "science-fiction",
        };
        vitest_1.vi.mocked(Category_service_1.addCategoryS).mockResolvedValue(newCategory);
        yield (0, Category_controller_1.addCategoryC)(req, res, next);
        (0, vitest_1.expect)(Category_service_1.addCategoryS).toHaveBeenCalledWith({
            name: "Science Fiction",
            description: "Science fiction books",
            slug: "",
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Category Added Successfully",
            data: newCategory,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass the error to next if adding a category fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Category Already Exist");
        vitest_1.vi.mocked(Category_service_1.addCategoryS).mockRejectedValue(error);
        yield (0, Category_controller_1.addCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("getCategoriesC", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {};
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.it)("should get all categories and return success response", () => __awaiter(void 0, void 0, void 0, function* () {
        const categories = [
            { name: "Science Fiction", slug: "science-fiction" },
            { name: "History", slug: "history" },
        ];
        vitest_1.vi.mocked(Category_service_1.getCategoriesS).mockResolvedValue(categories);
        yield (0, Category_controller_1.getCategoriesC)(req, res, next);
        (0, vitest_1.expect)(Category_service_1.getCategoriesS).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Categories Found Successfully",
            data: categories,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("pass the error to next if getting categories fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Failed to get categories");
        vitest_1.vi.mocked(Category_service_1.getCategoriesS).mockRejectedValue(error);
        yield (0, Category_controller_1.getCategoriesC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("getCategoryC", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            params: {
                slug: "science-fiction",
            },
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.it)("should get a category and return success response", () => __awaiter(void 0, void 0, void 0, function* () {
        const category = {
            id: "category-1",
            name: "Science Fiction",
            description: "Science fiction books",
            slug: "science-fiction",
        };
        vitest_1.vi.mocked(Category_service_1.getCategoryS).mockResolvedValue(category);
        yield (0, Category_controller_1.getCategoryC)(req, res, next);
        (0, vitest_1.expect)(Category_service_1.getCategoryS).toHaveBeenCalledWith("science-fiction");
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Category Found Successfully",
            data: category,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass the error to next if getting a category fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Category Not Found");
        vitest_1.vi.mocked(Category_service_1.getCategoryS).mockRejectedValue(error);
        yield (0, Category_controller_1.getCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if slug is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        req.params = {};
        yield (0, Category_controller_1.getCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "slug is required",
            statusCode: 400,
            statusText: responseStatus_1.responseStatus.FAILED,
        }));
        (0, vitest_1.expect)(Category_service_1.getCategoryS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("deleteCategoryC", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            params: {
                id: "category-1",
            },
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.it)("should delete a category and return success response", () => __awaiter(void 0, void 0, void 0, function* () {
        vitest_1.vi.mocked(Category_service_1.deleteCategoryS).mockResolvedValue(undefined);
        yield (0, Category_controller_1.deleteCategoryC)(req, res, next);
        (0, vitest_1.expect)(Category_service_1.deleteCategoryS).toHaveBeenCalledWith("category-1");
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Category Deleted Successfully",
            data: undefined
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass the error to next if deleting a category fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Category Has Products");
        vitest_1.vi.mocked(Category_service_1.deleteCategoryS).mockRejectedValue(error);
        yield (0, Category_controller_1.deleteCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if id is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        req.params = {};
        yield (0, Category_controller_1.deleteCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "id is required",
            statusCode: 400,
            statusText: responseStatus_1.responseStatus.FAILED,
        }));
        (0, vitest_1.expect)(Category_service_1.deleteCategoryS).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("updateCategoryC", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            params: {
                slug: "science-fiction",
            },
            body: {
                description: "Science fiction books",
            },
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.it)("should update a category and return success response", () => __awaiter(void 0, void 0, void 0, function* () {
        const category = {
            id: "category-1",
            name: "Science Fiction",
            description: "Science fiction books",
            slug: "science-fiction"
        };
        vitest_1.vi.mocked(Category_service_1.updateCategoryS).mockResolvedValue(category);
        yield (0, Category_controller_1.updateCategoryC)(req, res, next);
        (0, vitest_1.expect)(Category_service_1.updateCategoryS).toHaveBeenCalledWith("science-fiction", "Science fiction books");
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Category Updated Successfully",
            data: category
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass the error to next if updating a category fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Category Not Found");
        vitest_1.vi.mocked(Category_service_1.updateCategoryS).mockRejectedValue(error);
        yield (0, Category_controller_1.updateCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.json).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if slug is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        req.params = {};
        yield (0, Category_controller_1.updateCategoryC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "slug is required",
            statusCode: 400,
            statusText: responseStatus_1.responseStatus.FAILED,
        }));
        (0, vitest_1.expect)(Category_service_1.updateCategoryS).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=Category.controller.test.js.map