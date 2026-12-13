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
exports.updateUserProfileS = exports.getUserProfileS = void 0;
const cloudinaryconfig_1 = __importDefault(require("../../config/cloudinaryconfig"));
const uploadToCloudinary_1 = require("../../utils/uploadToCloudinary");
const order_repo_1 = require("../Orders/order.repo");
const WishList_repo_1 = require("../Wishlist/WishList.repo");
const profile_repo_1 = require("./profile.repo");
const getUserProfileS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const wishListItemsCount = yield (0, WishList_repo_1.getWishListItemsCount)(userId);
    const ordersCount = yield (0, order_repo_1.getOrdersCountByUserId)(userId);
    const profile = yield (0, profile_repo_1.getUserProfile)(userId);
    return Object.assign(Object.assign({}, profile), { ordersCount, wishListItemsCount });
});
exports.getUserProfileS = getUserProfileS;
const updateUserProfileS = (userId, updateData, file) => __awaiter(void 0, void 0, void 0, function* () {
    if (file) {
        const user = yield (0, profile_repo_1.getUserProfile)(userId);
        console.log("user", user);
        const oldImage = user === null || user === void 0 ? void 0 : user.imagePublicId;
        console.log("old images", oldImage);
        const result = yield (0, uploadToCloudinary_1.uploadToCloudinary)(file.buffer, "products");
        updateData.image = result.secure_url;
        updateData.imagePublicId = result.public_id;
        if (oldImage)
            yield cloudinaryconfig_1.default.uploader.destroy(oldImage);
        const filename = file.filename;
    }
    return yield (0, profile_repo_1.updateUserProfile)(userId, updateData);
});
exports.updateUserProfileS = updateUserProfileS;
//# sourceMappingURL=profile.service.js.map