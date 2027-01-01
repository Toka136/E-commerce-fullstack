"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const book_controller_1 = require("./book.controller");
const multerCode_1 = require("../../utils/multerCode");
const adminPermision_1 = require("../../MiddleWares/adminPermision");
const Validation_1 = require("../../MiddleWares/Validation");
const book_validation_1 = require("./book.validation");
const router = express_1.default.Router();
router.route("/addBook").post(adminPermision_1.adminPermision, multerCode_1.imageUpload.single("coverImage"), (0, Validation_1.validationSchema)(book_validation_1.addBookSchema), (0, Wrapper_1.default)(book_controller_1.addBook_C));
router.route("/updateBook").patch(adminPermision_1.adminPermision, multerCode_1.imageUpload.single("coverImage"), (0, Validation_1.validationSchema)(book_validation_1.updateBookSchema), (0, Wrapper_1.default)(book_controller_1.updateBook_C));
router.route("/deleteBook/:id").delete(adminPermision_1.adminPermision, (0, Wrapper_1.default)(book_controller_1.deleteBook_C));
router.route("/getBook/:id").get((0, Wrapper_1.default)(book_controller_1.getBook_C));
router.route("/getBooks").get((req, res, next) => {
    console.log("GET BOOKS ROUTE HIT");
    next();
}, (0, Wrapper_1.default)(book_controller_1.getBooks_C));
exports.default = router;
//# sourceMappingURL=book.routes.js.map