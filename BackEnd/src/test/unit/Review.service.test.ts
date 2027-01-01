import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockGetReviews, mockGetReviewsCount } = vi.hoisted(() => ({
  mockGetReviews: vi.fn(),
  mockGetReviewsCount: vi.fn(),
}));

vi.mock("../../modules/Reviews/review.repo", () => ({
  getReviews: mockGetReviews,
  getReviewsCount: mockGetReviewsCount,
  getReview: vi.fn(),
  getReviewById: vi.fn(),
  addReview: vi.fn(),
  editReview: vi.fn(),
  deleteReview: vi.fn(),
}));

vi.mock("../../modules/Books/book.repo", () => ({
  addRate: vi.fn(),
  editRate: vi.fn(),
  deleteRate: vi.fn(),
}));

vi.mock("../../config/redis", () => ({
  default: { get: vi.fn(), set: vi.fn(), keys: vi.fn(), del: vi.fn() },
}));

vi.mock("../../utils/invalidateCache", () => ({
  default: vi.fn(),
}));

import { getReviewsS } from "../../modules/Reviews/review.service";

describe("Review Service - getReviewsS", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return paginated reviews with default pagination", async () => {
    const fakeReviews = [
      {
        id: "rev-1",
        bookId: "book-1",
        userId: "user-1",
        rating: 5,
        review: "Excellent read",
        user: { id: "user-1", userName: "Alice", image: "" },
        book: { id: "book-1", title: "Dune", coverImage: "https://example.com/dune.jpg" },
      },
    ];

    mockGetReviews.mockResolvedValue(fakeReviews);
    mockGetReviewsCount.mockResolvedValue(1);

    const result = await getReviewsS({});

    expect(mockGetReviews).toHaveBeenCalledWith({}, 0, 10);
    expect(mockGetReviewsCount).toHaveBeenCalledWith({});
    expect(result).toEqual({
      reviews: fakeReviews,
      currentPage: 1,
      pageSize: 10,
      totalPage: 1,
      totalCount: 1,
    });
  });

  it("should apply bookId, userId, rating filters and custom pagination", async () => {
    mockGetReviews.mockResolvedValue([]);
    mockGetReviewsCount.mockResolvedValue(12);

    const result = await getReviewsS({
      bookId: "book-1",
      userId: "user-2",
      rating: 4,
      currentPage: 2,
      pageSize: 5,
    });

    const expectedWhere = {
      bookId: "book-1",
      userId: "user-2",
      rating: 4,
    };

    expect(mockGetReviews).toHaveBeenCalledWith(expectedWhere, 5, 5);
    expect(mockGetReviewsCount).toHaveBeenCalledWith(expectedWhere);
    expect(result).toEqual({
      reviews: [],
      currentPage: 2,
      pageSize: 5,
      totalPage: 3,
      totalCount: 12,
    });
  });

  it("should allow filtering by rating 0", async () => {
    mockGetReviews.mockResolvedValue([]);
    mockGetReviewsCount.mockResolvedValue(0);

    await getReviewsS({ rating: 0 });

    expect(mockGetReviews).toHaveBeenCalledWith({ rating: 0 }, 0, 10);
  });
});
