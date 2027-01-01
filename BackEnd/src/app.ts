import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import authRoutes from "./modules/Auth/Auth.routes";
import bookRoutes from "./modules/Books/book.routes";
import cartRoutes from "./modules/Cart/Cart.routes";
import orderRoutes from "./modules/Orders/order.routes";
import reviewRoutes from "./modules/Reviews/review.routes";
import wishlistRoutes from "./modules/Wishlist/WishList.routes";
import categoryRoutes from "./modules/Categories/Category.routes";
import addressRoutes from "./modules/Address/Address.routes";
import profileRoutes from "./modules/Profile/profile.routes";
import adminDashboard from "./modules/Admin/admin.route";
import couponRoutes from "./modules/Coupon/Coupon.routes";
import paymentRoutes from "./modules/Payment/payment.route";
import resetPassword from "./modules/ResetPassword/resetPassword.routes";
import webhooksRouter from "./services/fawaterak/webhooks.routes";
import { responseStatus } from "./utils/responseStatus";
import appError from "./utils/errorClass";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";

const app = express();

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    const allowed =
      !origin ||
      origin === "https://e-commerce-fullstack-8tow.vercel.app" || 
      origin === "https://e-commerce-fullstack-lzrs.vercel.app/" || 
    
      origin === "http://localhost:3000" ||
      origin === "http://localhost:3000/" ||
      origin===process.env.FRONTEND_URL
      // /^https:\/\/e-commerce-fullstack(-[\w]+)?-toka136s-projects\.vercel\.app$/.test(origin);

    if (allowed) {
      callback(null, true);
    } else {
      callback(new Error(`Not allowed by CORS: ${origin}`));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept-Language"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.get("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.send("Server is working!");
});

app.use((req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/adminDashboard", adminDashboard);
app.use("/api/password", resetPassword);
app.use("/api/coupon", couponRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/webhooks/fawaterak", webhooksRouter);

// app.use("/api/Uploads/", express.static(path.join(__dirname, "Uploads")));

app.use((req, res) => {
  res.status(404).json({
    statusText: responseStatus.FAILED,
    message: "This resource is not available",
  });
});

app.use((err: appError, req: Request, res: Response, next: NextFunction) => {
  console.log( "message", err.message)
  res.status(err.statusCode || 500).json({
    status: err.statusText || responseStatus.FAILED,
    statusCode: err.statusCode || 500,
    message: err.message,
  });
});

export default app;