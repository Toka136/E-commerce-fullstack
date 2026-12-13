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
exports.getBooks_C = exports.getBook_C = exports.deleteBook_C = exports.updateBook_C = exports.addBook_C = void 0;
const book_service_1 = require("./book.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const addBook_C = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, book_service_1.addBook_S)(req.body, req.file);
        res.status(200).json({
            status: "success",
            message: "Book Added Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addBook_C = addBook_C;
const updateBook_C = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, book_service_1.editBook_S)(req.body, req.file);
        res.status(200).json({
            status: "success",
            message: "Book Updated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.updateBook_C = updateBook_C;
const deleteBook_C = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!id) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, book_service_1.deleteBook_S)(id);
        res.status(200).json({
            status: "success",
            message: "Book Deleted Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteBook_C = deleteBook_C;
const getBook_C = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!id) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, book_service_1.getBook_S)(id);
        res.status(200).json({
            status: "success",
            message: "Book Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getBook_C = getBook_C;
const getBooks_C = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, book_service_1.getBooks_S)(req.query);
        res.status(200).json({
            status: "success",
            message: "Books Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getBooks_C = getBooks_C;
//# sourceMappingURL=book.controller.js.map