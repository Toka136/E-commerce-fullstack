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
exports.checkQuantity = void 0;
const errorClass_1 = __importDefault(require("../../../utils/errorClass"));
const responseStatus_1 = require("../../../utils/responseStatus");
const Cart_repo_1 = require("../../Cart/Cart.repo");
const checkQuantity = (books, bookId, quantity, id) => __awaiter(void 0, void 0, void 0, function* () {
    const book = books.find((book) => book.id === bookId);
    if (!book) {
        yield (0, Cart_repo_1.removeProductFromCart)(id, bookId);
        throw new errorClass_1.default("Book Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (book.stock < quantity) {
        throw new errorClass_1.default("not enough stock", 400, responseStatus_1.responseStatus.FAILED);
    }
    return book;
});
exports.checkQuantity = checkQuantity;
//# sourceMappingURL=checkQuantity.js.map