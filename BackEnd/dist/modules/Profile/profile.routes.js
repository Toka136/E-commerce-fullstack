"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const profile_controller_1 = require("./profile.controller");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const Validation_1 = require("../../MiddleWares/Validation");
const profile_validation_1 = require("./profile.validation");
const multerCode_1 = require("../../utils/multerCode");
const router = express_1.default.Router();
router.route("/getProfile").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(profile_controller_1.getUserProfileC));
router.route("/updateProfile").patch(authenticationMiddleware_1.authenticationMiddleware, multerCode_1.imageUpload.single("image"), (0, Validation_1.validationSchema)(profile_validation_1.updateProfileSchema), (0, Wrapper_1.default)(profile_controller_1.updateProfileC));
exports.default = router;
//# sourceMappingURL=profile.routes.js.map