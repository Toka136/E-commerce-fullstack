"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const Auth_controller_1 = require("./Auth.controller");
const Validation_1 = require("../../MiddleWares/Validation");
const Auth_validation_1 = require("./Auth.validation");
const multerCode_1 = require("../../utils/multerCode");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const emailVerification_controller_1 = require("../EmailVerification/emailVerification.controller");
const router = express_1.default.Router();
router.route("/register").post(multerCode_1.imageUpload.single("image"), (0, Validation_1.validationSchema)(Auth_validation_1.registerSchema), (0, Wrapper_1.default)(Auth_controller_1.C_register));
router.route("/login").post((0, Wrapper_1.default)(Auth_controller_1.C_login));
router.route("/logout").post((0, Wrapper_1.default)(Auth_controller_1.C_logout));
router.route("/refreshToken").post((0, Wrapper_1.default)(Auth_controller_1.C_refreshToken));
router.route("/authMe").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Auth_controller_1.C_authMe));
router.route("/verify").post((0, Wrapper_1.default)(emailVerification_controller_1.veifyEmailC));
exports.default = router;
//# sourceMappingURL=Auth.routes.js.map