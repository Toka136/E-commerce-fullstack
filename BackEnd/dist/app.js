"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const Auth_routes_1 = __importDefault(require("./modules/Auth/Auth.routes"));
const book_routes_1 = __importDefault(require("./modules/Books/book.routes"));
const Cart_routes_1 = __importDefault(require("./modules/Cart/Cart.routes"));
const order_routes_1 = __importDefault(require("./modules/Orders/order.routes"));
const review_routes_1 = __importDefault(require("./modules/Reviews/review.routes"));
const WishList_routes_1 = __importDefault(require("./modules/Wishlist/WishList.routes"));
const Category_routes_1 = __importDefault(require("./modules/Categories/Category.routes"));
const Address_routes_1 = __importDefault(require("./modules/Address/Address.routes"));
const profile_routes_1 = __importDefault(require("./modules/Profile/profile.routes"));
const admin_route_1 = __importDefault(require("./modules/Admin/admin.route"));
const Coupon_routes_1 = __importDefault(require("./modules/Coupon/Coupon.routes"));
const payment_route_1 = __importDefault(require("./modules/Payment/payment.route"));
const resetPassword_routes_1 = __importDefault(require("./modules/ResetPassword/resetPassword.routes"));
const webhooks_routes_1 = __importDefault(require("./services/fawaterak/webhooks.routes"));
const responseStatus_1 = require("./utils/responseStatus");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const corsOptions = {
    origin: (origin, callback) => {
        const allowed = !origin ||
            origin === "https://e-commerce-fullstack-8tow.vercel.app" ||
            origin === "http://localhost:3000" ||
            origin === "http://localhost:3000/" ||
            origin === process.env.FRONTEND_URL;
        // /^https:\/\/e-commerce-fullstack(-[\w]+)?-toka136s-projects\.vercel\.app$/.test(origin);
        if (allowed) {
            callback(null, true);
        }
        else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept-Language"],
};
app.use((0, cors_1.default)(corsOptions));
app.options(/.*/, (0, cors_1.default)(corsOptions));
app.get("/test", (req, res) => {
    console.log("TEST ROUTE HIT");
    res.send("Server is working!");
});
app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/api/auth", Auth_routes_1.default);
app.use("/api/books", book_routes_1.default);
app.use("/api/cart", Cart_routes_1.default);
app.use("/api/order", order_routes_1.default);
app.use("/api/category", Category_routes_1.default);
app.use("/api/review", review_routes_1.default);
app.use("/api/wishlist", WishList_routes_1.default);
app.use("/api/address", Address_routes_1.default);
app.use("/api/profile", profile_routes_1.default);
app.use("/api/adminDashboard", admin_route_1.default);
app.use("/api/password", resetPassword_routes_1.default);
app.use("/api/coupon", Coupon_routes_1.default);
app.use("/api/payment", payment_route_1.default);
app.use("/api/webhooks/fawaterak", webhooks_routes_1.default);
// app.use("/api/Uploads/", express.static(path.join(__dirname, "Uploads")));
app.use((req, res) => {
    res.status(404).json({
        statusText: responseStatus_1.responseStatus.FAILED,
        message: "This resource is not available",
    });
});
app.use((err, req, res, next) => {
    console.log("message", err.message);
    res.status(err.statusCode || 500).json({
        status: err.statusText || responseStatus_1.responseStatus.FAILED,
        statusCode: err.statusCode || 500,
        message: err.message,
    });
});
exports.default = app;
//# sourceMappingURL=app.js.map