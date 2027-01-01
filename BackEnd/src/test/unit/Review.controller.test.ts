import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NextFunction, Request, Response } from "express";

const { mockGetReviewsS } = vi.hoisted(() => ({
  mockGetReviewsS: vi.fn(),
}));

vi.mock("../../modules/Reviews/review.service", () => ({
  getReviewsS: mockGetReviewsS,
  addReviewS: vi.fn(),
  editReviewS: vi.fn(),
  deleteReviewS: vi.fn(),
}));

import { getReviewsC } from "../../modules/Reviews/review.controller";
import appError from "../../utils/errorClass";

describe("Review Controller - getReviewsC", () => {
  let req: Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    vi.clearAllMocks();
    req = { query: {} } as unknown as Request;
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn().mockReturnThis(),
    } as unknown as Response;
    next = vi.fn() as unknown as NextFunction;
  });

  it("should return 200 with parsed query parameters", async () => {
    const serviceResult = {
      reviews: [],
      currentPage: 2,
      pageSize: 5,
      totalPage: 0,
      totalCount: 0,
    };
    req.query = { bookId: "book-1", rating: "4", currentPage: "2", pageSize: "5" };
    mockGetReviewsS.mockResolvedValue(serviceResult);

    await getReviewsC(req, res, next);

    expect(mockGetReviewsS).toHaveBeenCalledWith({
      bookId: "book-1",
      rating: 4,
      currentPage: 2,
      pageSize: 5,
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      status: "success",
      message: "Reviews Found Successfully",
      data: serviceResult,
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should call next with 400 appError for invalid rating query", async () => {
    req.query = { rating: "6" };

    await getReviewsC(req, res, next);

    expect(mockGetReviewsS).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledTimes(1);
    const err = (next as ReturnType<typeof vi.fn>).mock.calls[0]?.[0];
    expect(err).toBeInstanceOf(appError);
    expect(err.statusCode).toBe(400);
  });

  it("should forward service errors to next", async () => {
    const error = new Error("DB error");
    mockGetReviewsS.mockRejectedValue(error);

    await getReviewsC(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
