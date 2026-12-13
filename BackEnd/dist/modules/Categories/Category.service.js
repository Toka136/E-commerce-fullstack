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
exports.updateCategoryS = exports.deleteCategoryS = exports.getCategoriesS = exports.getCategoryS = exports.addCategoryS = void 0;
const slugify_1 = __importDefault(require("slugify"));
const Category_repo_1 = require("./Category.repo");
const responseStatus_1 = require("../../utils/responseStatus");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const book_repo_1 = require("../Books/book.repo");
// import { getBooksbyCategory } from "../Books/book.repo";
const addCategoryS = (category) => __awaiter(void 0, void 0, void 0, function* () {
    const slug = (0, slugify_1.default)(category.name, {
        lower: true,
        strict: true
    });
    const categoryExist = yield (0, Category_repo_1.getCategory)(slug);
    if (categoryExist) {
        throw new errorClass_1.default("Category Already Exist", 400, responseStatus_1.responseStatus.FAILED);
    }
    category.slug = slug;
    const newCategory = yield (0, Category_repo_1.addCategory)(category);
    return newCategory;
});
exports.addCategoryS = addCategoryS;
const getCategoryS = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield (0, Category_repo_1.getCategory)(slug);
    if (!category) {
        throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    return category;
});
exports.getCategoryS = getCategoryS;
const getCategoriesS = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const pageSize = query.pageSize ? parseInt(query.pageSize) : 4;
    const currentPage = Math.max((query.currentPage ? parseInt(query.currentPage) : 1), 1);
    const skip = (currentPage - 1) * pageSize;
    const response = yield (0, Category_repo_1.getCategories)(skip, pageSize);
    return Object.assign(Object.assign({}, response), { currentPage });
});
exports.getCategoriesS = getCategoriesS;
const deleteCategoryS = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const products = yield (0, book_repo_1.getBooksbyCategory)(id);
    if (products.length > 0) {
        throw new errorClass_1.default("Category Has Products", 400, responseStatus_1.responseStatus.FAILED);
    }
    else {
        yield (0, Category_repo_1.deleteCategory)(id);
    }
});
exports.deleteCategoryS = deleteCategoryS;
const updateCategoryS = (slug, description) => __awaiter(void 0, void 0, void 0, function* () {
    const categoryExist = yield (0, Category_repo_1.getCategory)(slug);
    if (!categoryExist) {
        throw new errorClass_1.default("Category Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const newCategory = yield (0, Category_repo_1.updateCategory)(slug, description);
    return newCategory;
});
exports.updateCategoryS = updateCategoryS;
//# sourceMappingURL=Category.service.js.map