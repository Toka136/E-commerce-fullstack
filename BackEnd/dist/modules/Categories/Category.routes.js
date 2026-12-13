"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Category_controller_1 = require("./Category.controller");
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const adminPermision_1 = require("../../MiddleWares/adminPermision");
const routes = express_1.default.Router();
routes.route("/addCategory").post(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Category_controller_1.addCategoryC));
routes.route("/getCategories").get((0, Wrapper_1.default)(Category_controller_1.getCategoriesC));
routes.route("/getCategory/:slug").get((0, Wrapper_1.default)(Category_controller_1.getCategoryC));
routes.route("/deleteCategory/:id").delete(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Category_controller_1.deleteCategoryC));
routes.route("/updateCategory/:slug").patch(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Category_controller_1.updateCategoryC));
exports.default = routes;
//# sourceMappingURL=Category.routes.js.map