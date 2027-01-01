"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const review_controller_1 = require("./review.controller");
const review_validation_1 = require("./review.validation");
const Validation_1 = require("../../MiddleWares/Validation");
const userPermission_1 = require("../../MiddleWares/userPermission");
const reviewPermision_1 = require("../../MiddleWares/reviewPermision");
const deleteReviewPermision_1 = require("../../MiddleWares/deleteReviewPermision");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const router = express_1.default.Router();
router.route("/addReview").post(authenticationMiddleware_1.authenticationMiddleware, userPermission_1.userPermission, (0, Validation_1.validationSchema)(review_validation_1.reviewSchema), (0, Wrapper_1.default)(review_controller_1.addReviewC));
router.route("/editReview").patch(authenticationMiddleware_1.authenticationMiddleware, reviewPermision_1.reviewPermision, (0, Validation_1.validationSchema)(review_validation_1.editReviewSchema), (0, Wrapper_1.default)(review_controller_1.editReviewC));
router.route("/deleteReview").delete(authenticationMiddleware_1.authenticationMiddleware, deleteReviewPermision_1.deleteReviewPermision, (0, Validation_1.validationSchema)(review_validation_1.editReviewSchema), (0, Wrapper_1.default)(review_controller_1.deleteReviewC));
router.route("/getReviews").get((0, Wrapper_1.default)(review_controller_1.getReviewsC));
exports.default = router;
//# sourceMappingURL=review.routes.js.map