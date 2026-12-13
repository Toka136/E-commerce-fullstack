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
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const WishList_controller_1 = require("../../modules/Wishlist/WishList.controller");
const responseStatus_1 = require("../../utils/responseStatus");
const { mockGetWishListS, mockAddBookWishListS, mockDeleteBookWS, mockMoveToCartS, } = vitest_1.vi.hoisted(() => ({
    mockGetWishListS: vitest_1.vi.fn(),
    mockAddBookWishListS: vitest_1.vi.fn(),
    mockDeleteBookWS: vitest_1.vi.fn(),
    mockMoveToCartS: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Wishlist/WishList.service", () => ({
    getWishListS: mockGetWishListS,
    addBookWishListS: mockAddBookWishListS,
    deleteBookWS: mockDeleteBookWS,
    moveToCartS: mockMoveToCartS,
}));
(0, vitest_1.describe)("Wishlist Controller", () => {
    let req;
    let res;
    let next;
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        req = {
            user: {
                id: "user-1",
                email: "test@example.com",
                role: "USER",
            },
            body: {},
        };
        res = {
            status: vitest_1.vi.fn().mockReturnThis(),
            json: vitest_1.vi.fn().mockReturnThis(),
        };
        next = vitest_1.vi.fn();
    });
    (0, vitest_1.describe)("getWishListC", () => {
        (0, vitest_1.it)("should return the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            const wishList = {
                id: "wishlist-1",
                userId: "user-1",
                items: [{ id: "book-1" }],
            };
            mockGetWishListS.mockResolvedValue(wishList);
            yield (0, WishList_controller_1.getWishListC)(req, res, next);
            (0, vitest_1.expect)(mockGetWishListS).toHaveBeenCalledWith("user-1");
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith(wishList);
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should throw an error if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
            req.user = { id: "", email: "", role: "" };
            yield (0, WishList_controller_1.getWishListC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledOnce();
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
                message: "You are not logged in",
                statusCode: 401,
                statusText: responseStatus_1.responseStatus.FAILED,
            }));
            (0, vitest_1.expect)(mockGetWishListS).not.toHaveBeenCalled();
            (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
            const error = new Error("Wishlist service failed");
            mockGetWishListS.mockRejectedValue(error);
            yield (0, WishList_controller_1.getWishListC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        }));
    });
    (0, vitest_1.describe)("addBookWishListC", () => {
        (0, vitest_1.it)("should add a book to the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            req.body = { bookId: "book-1" };
            mockAddBookWishListS.mockResolvedValue("book-1");
            yield (0, WishList_controller_1.addBookWishListC)(req, res, next);
            (0, vitest_1.expect)(mockAddBookWishListS).toHaveBeenCalledWith("user-1", "book-1");
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Added Successfully",
                data: "book-1",
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should throw an error if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
            req.user = { id: "", email: "", role: "" };
            req.body = { bookId: "book-1" };
            yield (0, WishList_controller_1.addBookWishListC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
                message: "You are not logged in",
                statusCode: 401,
                statusText: responseStatus_1.responseStatus.FAILED,
            }));
            (0, vitest_1.expect)(mockAddBookWishListS).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
            req.body = { bookId: "book-1" };
            const error = new Error("Failed to add book");
            mockAddBookWishListS.mockRejectedValue(error);
            yield (0, WishList_controller_1.addBookWishListC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        }));
    });
    (0, vitest_1.describe)("deleteBookWC", () => {
        (0, vitest_1.it)("should delete a book from the wishlist", () => __awaiter(void 0, void 0, void 0, function* () {
            req.body = { bookId: "book-1" };
            mockDeleteBookWS.mockResolvedValue("book-1");
            yield (0, WishList_controller_1.deleteBookWC)(req, res, next);
            (0, vitest_1.expect)(mockDeleteBookWS).toHaveBeenCalledWith("user-1", "book-1");
            (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
            (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
                status: "success",
                message: "Book Deleted Successfully",
                data: "book-1",
            });
            (0, vitest_1.expect)(next).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should throw an error if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
            req.user = { id: "", email: "", role: "" };
            req.body = { bookId: "book-1" };
            yield (0, WishList_controller_1.deleteBookWC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
                message: "You are not logged in",
                statusCode: 401,
                statusText: responseStatus_1.responseStatus.FAILED,
            }));
            (0, vitest_1.expect)(mockDeleteBookWS).not.toHaveBeenCalled();
        }));
        (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
            req.body = { bookId: "book-1" };
            const error = new Error("Failed to delete book");
            mockDeleteBookWS.mockRejectedValue(error);
            yield (0, WishList_controller_1.deleteBookWC)(req, res, next);
            (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        }));
    });
    //   describe("moveToCartC", () => {
    //     it("should move a product to the cart", async () => {
    //       req.body = { productId: "product-1" };
    //       mockMoveToCartS.mockResolvedValue("product-1");
    //       await moveToCartC(
    //         req as Request,
    //         res as Response,
    //         next
    //       );
    //       expect(mockMoveToCartS).toHaveBeenCalledWith(
    //         "user-1",
    //         "product-1"
    //       );
    //       expect(res.status).toHaveBeenCalledWith(200);
    //       expect(res.json).toHaveBeenCalledWith({
    //         status: "success",
    //         message: "Product Deleted Successfully",
    //         data: "product-1",
    //       });
    //       expect(next).not.toHaveBeenCalled();
    //     });
    //     it("should throw an error if user is not logged in", async () => {
    //       req.user = undefined;
    //       req.body = { productId: "product-1" };
    //       await moveToCartC(
    //         req as Request,
    //         res as Response,
    //         next
    //       );
    //       expect(next).toHaveBeenCalledWith(
    //         expect.objectContaining({
    //           message: "You are not logged in",
    //           statusCode: 401,
    //           statusText: responseStatus.FAILED,
    //         })
    //       );
    //       expect(mockMoveToCartS).not.toHaveBeenCalled();
    //     });
    //     it("should pass service errors to next", async () => {
    //       req.body = { productId: "product-1" };
    //       const error = new Error("Failed to move product to cart");
    //       mockMoveToCartS.mockRejectedValue(error);
    //       await moveToCartC(
    //         req as Request,
    //         res as Response,
    //         next
    //       );
    //       expect(next).toHaveBeenCalledWith(error);
    //     });
    //   });
});
//# sourceMappingURL=Wishlist.controller.test.js.map