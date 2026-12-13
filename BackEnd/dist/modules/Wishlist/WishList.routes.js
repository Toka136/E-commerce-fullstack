"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const WishList_controller_1 = require("./WishList.controller");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const router = express_1.default.Router();
router.route("/getWishList").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(WishList_controller_1.getWishListC));
router.route("/addBook").post(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(WishList_controller_1.addBookWishListC));
router.route("/deleteBook").delete(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(WishList_controller_1.deleteBookWC));
router.route("/moveToCart").post(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(WishList_controller_1.moveToCartC));
exports.default = router;
//# sourceMappingURL=WishList.routes.js.map