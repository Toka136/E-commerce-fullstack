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
exports.updateCategoryC = exports.deleteCategoryC = exports.getCategoryC = exports.getCategoriesC = exports.addCategoryC = void 0;
const Category_service_1 = require("./Category.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const addCategoryC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const category = {
            name: req.body.name,
            description: req.body.description,
            slug: "",
        };
        const newCategory = yield (0, Category_service_1.addCategoryS)(category);
        res.status(200).json({
            status: "success",
            message: "Category Added Successfully",
            data: newCategory
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addCategoryC = addCategoryC;
const getCategoriesC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const categories = yield (0, Category_service_1.getCategoriesS)(req.query);
        res.status(200).json({
            status: "success",
            message: "Categories Found Successfully",
            data: categories
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getCategoriesC = getCategoriesC;
const getCategoryC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
        if (!slug) {
            throw new errorClass_1.default("slug is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const category = yield (0, Category_service_1.getCategoryS)(slug);
        res.status(200).json({
            status: "success",
            message: "Category Found Successfully",
            data: category
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getCategoryC = getCategoryC;
const deleteCategoryC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!id) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Category_service_1.deleteCategoryS)(id);
        res.status(200).json({
            status: "success",
            message: "Category Deleted Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteCategoryC = deleteCategoryC;
const updateCategoryC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
        const description = req.body.description;
        if (!slug) {
            throw new errorClass_1.default("slug is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Category_service_1.updateCategoryS)(slug, description);
        res.status(200).json({
            status: "success",
            message: "Category Updated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.updateCategoryC = updateCategoryC;
//# sourceMappingURL=Category.controller.js.map