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
exports.updateCategory = exports.deleteCategory = exports.getCategories = exports.getCategory = exports.addCategory = void 0;
const prisma_1 = require("../../config/prisma");
const MAX_PAGE_SIZE = 50;
const addCategory = (category) => __awaiter(void 0, void 0, void 0, function* () {
    const newCategory = yield prisma_1.prisma.category.create({ data: category });
    return newCategory;
});
exports.addCategory = addCategory;
const getCategory = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.category.findUnique({ where: { slug } });
});
exports.getCategory = getCategory;
const getCategories = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (skip = 0, pageSize = 10) {
    const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
    const [categories, totalCount] = yield prisma_1.prisma.$transaction([
        prisma_1.prisma.category.findMany({
            skip,
            take,
        }),
        prisma_1.prisma.category.count(),
    ]);
    return {
        categories,
        totalCount,
        totalPages: Math.ceil(totalCount / take),
    };
});
exports.getCategories = getCategories;
const deleteCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.category.delete({ where: { id } });
});
exports.deleteCategory = deleteCategory;
const updateCategory = (slug, description) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.category.update({ where: { slug }, data: { description } });
});
exports.updateCategory = updateCategory;
//# sourceMappingURL=Category.repo.js.map