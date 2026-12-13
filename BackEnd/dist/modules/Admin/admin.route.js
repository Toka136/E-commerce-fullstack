"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const admin_controller_1 = require("./admin.controller");
const adminPermision_1 = require("../../MiddleWares/adminPermision");
const router = express_1.default.Router();
router.route("/Cards").get(adminPermision_1.adminPermision, (0, Wrapper_1.default)(admin_controller_1.getCards));
exports.default = router;
//# sourceMappingURL=admin.route.js.map