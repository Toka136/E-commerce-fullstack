"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const Address_controller_1 = require("./Address.controller");
const Validation_1 = require("../../MiddleWares/Validation");
const Address_validation_1 = require("./Address.validation");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const addressPermision_1 = require("../../MiddleWares/addressPermision");
const router = express_1.default.Router();
router.route("/addAddress").post(authenticationMiddleware_1.authenticationMiddleware, (0, Validation_1.validationSchema)(Address_validation_1.addSchema), (0, Wrapper_1.default)(Address_controller_1.addAddressC));
router.route("/getAddresses").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Address_controller_1.getAddressesC));
router.route("/getAddress/:addressId").get(authenticationMiddleware_1.authenticationMiddleware, addressPermision_1.addressPermision, (0, Wrapper_1.default)(Address_controller_1.getAddressC));
router.route("/updateAddress/:addressId").patch(authenticationMiddleware_1.authenticationMiddleware, addressPermision_1.addressPermision, (0, Validation_1.validationSchema)(Address_validation_1.updateSchema), (0, Wrapper_1.default)(Address_controller_1.updateAddressC));
router.route("/deleteAddress/:addressId").delete(authenticationMiddleware_1.authenticationMiddleware, addressPermision_1.addressPermision, (0, Wrapper_1.default)(Address_controller_1.deleteAddressC));
router.route("/setDefault/:addressId").patch(authenticationMiddleware_1.authenticationMiddleware, addressPermision_1.addressPermision, (0, Wrapper_1.default)(Address_controller_1.setAddressDefaultC));
exports.default = router;
//# sourceMappingURL=Address.routes.js.map