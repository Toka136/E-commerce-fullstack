"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const resetPassword_controller_1 = require("./resetPassword.controller");
const router = express_1.default.Router();
router.route("/resetLink").post((0, Wrapper_1.default)(resetPassword_controller_1.sendResetPasswordLinkC));
router.route("/resetPassword").post((0, Wrapper_1.default)(resetPassword_controller_1.resetPasswordC));
exports.default = router;
//# sourceMappingURL=resetPassword.routes.js.map