import { describe, it, expect, vi, beforeEach } from "vitest";
import { addCategory, getCategory, getCategories, deleteCategory, updateCategory } from "../../modules/Categories/Category.repo";
import { categoryI } from "../../modules/Categories/Category.types";
import { promise } from "zod";
const MAX_PAGE_SIZE=50

const { mockCategory,mockPrisma } = vi.hoisted(() => ({
  mockCategory: {
    create: vi.fn(),
    findUnique: vi.fn(),
    findMany: vi.fn(),
    delete: vi.fn(),
    update: vi.fn(),
     count: vi.fn(),
  },
  mockPrisma:{
    $transaction:vi.fn()
  }
}));

vi.mock("../../config/prisma", () => ({
  prisma: {
    category: mockCategory,
     $transaction: mockPrisma.$transaction
  },
}));

describe("Category Repository", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // describe("addCategory", () => {
  //   it("should create a category and return it", async () => {
  //     const category: categoryI = {
  //       name: "Science Fiction",
  //       description: "Science fiction books",
  //       slug: "science-fiction",
  //     };

  //     const createdCategory = {
  //       id: "category-1",
  //       ...category,
  //     };

  //     mockCategory.create.mockResolvedValue(createdCategory);

  //     const result = await addCategory(category);

  //     expect(mockCategory.create).toHaveBeenCalledWith({
  //       data: category,
  //     });

  //     expect(result).toEqual(createdCategory);
  //   });
  // });

  // describe("getCategory", () => {
  //   it("should find a category by slug and return it", async () => {
  //     const category = {
  //       id: "category-1",
  //       name: "Science Fiction",
  //       description: "Science fiction books",
  //       slug: "science-fiction",
  //     };

  //     mockCategory.findUnique.mockResolvedValue(category);

  //     const result = await getCategory("science-fiction");

  //     expect(mockCategory.findUnique).toHaveBeenCalledWith({
  //       where: { slug: "science-fiction" },
  //     });

  //     expect(result).toEqual(category);
  //   });

  //   it("should return null if the category does not exist", async () => {
  //     mockCategory.findUnique.mockResolvedValue(null);

  //     const result = await getCategory("unknown-category");

  //     expect(result).toBeNull();
  //   });
  // });

 describe("getCategories", () => {
  beforeEach(() => {
    mockPrisma.$transaction.mockImplementation(
      async (queries) => Promise.all(queries)
    );
  });

  it("should return categories with pagination metadata", async () => {
    const categories = [
      {
        id: "category-1",
        name: "Science Fiction",
        description: "Science fiction books",
        slug: "science-fiction",
      },
      {
        id: "category-2",
        name: "Fantasy",
        description: "Fantasy books",
        slug: "fantasy",
      },
    ];

    mockCategory.findMany.mockResolvedValue(categories);
    mockCategory.count.mockResolvedValue(2);

    const result = await getCategories();

    expect(mockCategory.findMany).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
    });

    expect(mockCategory.count).toHaveBeenCalledOnce();

    expect(result).toEqual({
      categories,
      totalCount: 2,
      totalPages: 1,
    });
  });

  it("should return empty categories if none exist", async () => {
    mockCategory.findMany.mockResolvedValue([]);
    mockCategory.count.mockResolvedValue(0);

    const result = await getCategories();

    expect(result).toEqual({
      categories: [],
      totalCount: 0,
      totalPages: 0,
    });
  });

  it("should apply skip and pageSize correctly", async () => {
    mockCategory.findMany.mockResolvedValue([]);
    mockCategory.count.mockResolvedValue(25);

    const result = await getCategories(10, 5);

    expect(mockCategory.findMany).toHaveBeenCalledWith({
      skip: 10,
      take: 5,
    });

    expect(result.totalPages).toBe(5);
  });

  it("should limit pageSize to MAX_PAGE_SIZE", async () => {
    mockCategory.findMany.mockResolvedValue([]);
    mockCategory.count.mockResolvedValue(100);

    await getCategories(0, 1000);

    expect(mockCategory.findMany).toHaveBeenCalledWith({
      skip: 0,
      take: MAX_PAGE_SIZE,
    });
  });

  it("should use minimum pageSize of 1", async () => {
    mockCategory.findMany.mockResolvedValue([]);
    mockCategory.count.mockResolvedValue(5);

    await getCategories(0, 0);

    expect(mockCategory.findMany).toHaveBeenCalledWith({
      skip: 0,
      take: 1,
    });
  });
});

  describe("deleteCategory", () => {
    it("should delete a category by id and return the deleted category", async () => {
      const deletedCategory = {
        id: "category-1",
        name: "Science Fiction",
        description: "Science fiction books",
        slug: "science-fiction",
      };

      mockCategory.delete.mockResolvedValue(deletedCategory);

      const result = await deleteCategory("category-1");

      expect(mockCategory.delete).toHaveBeenCalledWith({
        where: { id: "category-1" },
      });

      expect(result).toEqual(deletedCategory);
    });
  });

  describe("updateCategory", () => {
    it("should update a category description and return the updated category", async () => {
      const updatedCategory = {
        id: "category-1",
        name: "Science Fiction",
        description: "Updated description",
        slug: "science-fiction",
      };

      mockCategory.update.mockResolvedValue(updatedCategory);

      const result = await updateCategory(
        "science-fiction",
        "Updated description"
      );

      expect(mockCategory.update).toHaveBeenCalledWith({
        where: { slug: "science-fiction" },
        data: { description: "Updated description" },
      });

      expect(result).toEqual(updatedCategory);
    });
  });
});