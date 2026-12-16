import { beforeEach, describe, expect, it, vi } from "vitest";


import { addCategoryS, deleteCategoryS, getCategoriesS, getCategoryS, updateCategoryS } from "../../modules/Categories/Category.service";

import { categoryI } from "../../modules/Categories/Category.types";
const {mockAddCategory,mockDeleteCategory,mockGetCategories,mockGetCategory,mockUpdateCategory,mockGetBooksbyCategory}=vi.hoisted(()=>({
  mockAddCategory: vi.fn(),
  mockDeleteCategory: vi.fn(),
  mockGetCategories: vi.fn(),
  mockGetCategory: vi.fn(),
  mockUpdateCategory: vi.fn(),
  mockGetBooksbyCategory:vi.fn()
}))
vi.mock("../../modules/Categories/Category.repo", () => ({
  addCategory: mockAddCategory,
  deleteCategory: mockDeleteCategory,
  getCategories: mockGetCategories,
  getCategory: mockGetCategory,
  updateCategory:mockUpdateCategory,

}));

vi.mock("../../modules/Books/book.repo", () => ({
  getBooksbyCategory: mockGetBooksbyCategory,
}));
describe("Category Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
describe("addCategoryS", () => {
  

  it("should create a category with a generated slug", async () => {
    const category = {
      name: "Science Fiction",
    } as categoryI;

    const savedCategory = {
      ...category,
      slug: "science-fiction",
    };

    mockGetCategory.mockResolvedValue(null as any);

   mockAddCategory.mockResolvedValue(
      savedCategory as any
    );

    const result = await addCategoryS(category);

    expect(mockGetCategory).toHaveBeenCalledWith(
      "science-fiction"
    );

    expect(mockAddCategory).toHaveBeenCalledWith({
      name: "Science Fiction",
      slug: "science-fiction",
    });

    expect(result).toEqual(savedCategory);
  });
  it("should throw an error if the category already exists", async () => {
  const category = {
    name: "Science Fiction",
  } as categoryI;

  mockGetCategory.mockResolvedValue({
    name: "Science Fiction",
    slug: "science-fiction",
  } as any);

  await expect(addCategoryS(category)).rejects.toMatchObject({
    message: "Category Already Exist",
  });

  expect(mockAddCategory).not.toHaveBeenCalled();
  });
});
describe("getCategoryS", () => {
  

  it("should return the category if it exists", async () => {
    const category = {
      name: "Science Fiction",
      slug: "science-fiction",
    };

    mockGetCategory.mockResolvedValue(category as any);

    const result = await getCategoryS("science-fiction");

    expect(mockGetCategory).toHaveBeenCalledWith("science-fiction");
    expect(result).toEqual(category);
  });

  it("should throw an error if the category does not exist", async () => {
     mockGetCategory.mockResolvedValue(null as any);

    await expect(
      getCategoryS("unknown-category")
    ).rejects.toMatchObject({
      message: "Category Not Found",
    });

    expect( mockGetCategory).toHaveBeenCalledWith("unknown-category");
  });
});
describe("getCategoriesS", () => {
  it("should return all categories with pagination", async () => {
    const query = {
      pageSize: "2",
      currentPage: "1",
    };

    const response = {
      categories: [
        { name: "Science Fiction", slug: "science-fiction" },
        { name: "History", slug: "history" },
      ],
      totalPages: 1,
    };

   mockGetCategories.mockResolvedValue(response as any);

    const result = await getCategoriesS(query);

    expect(mockGetCategories).toHaveBeenCalledOnce();
    expect(mockGetCategories).toHaveBeenCalledWith(0, 2);

    expect(result).toEqual({
      ...response,
      currentPage: 1,
    });
  });

  it("should use default pagination values if query is empty", async () => {
    const query = {};

    const response = {
      categories: [],
      totalPages: 0,
    };

    mockGetCategories.mockResolvedValue(response as any);

    const result = await getCategoriesS(query);

    expect(mockGetCategories).toHaveBeenCalledWith(0, 4);

    expect(result).toEqual({
      ...response,
      currentPage: 1,
    });
  });

  it("should calculate skip based on currentPage and pageSize", async () => {
    const query = {
      pageSize: "5",
      currentPage: "3",
    };

    mockGetCategories.mockResolvedValue({
      categories: [],
      totalPages: 0,
    } as any);

    await getCategoriesS(query);

    expect(mockGetCategories).toHaveBeenCalledWith(10, 5);
  });

  it("should use page 1 if currentPage is less than 1", async () => {
    const query = {
      pageSize: "5",
      currentPage: "0",
    };

   mockGetCategories.mockResolvedValue({
      categories: [],
      totalPages: 0,
    } as any);

    const result = await getCategoriesS(query);

    expect(mockGetCategories).toHaveBeenCalledWith(0, 5);
    expect(result.currentPage).toBe(1);
  });
});
describe("deleteCategoryS", () => {
  

  it("should throw an error if the category has books", async () => {
    const books = [
      { id: "book-1", title: "Book One" },
    ];

    mockGetBooksbyCategory.mockResolvedValue(books as any);

    await expect(
      deleteCategoryS("category-1")
    ).rejects.toMatchObject({
      message: "Category Has Products",
    });

    expect(mockGetBooksbyCategory).toHaveBeenCalledWith("category-1");
    expect(mockDeleteCategory).not.toHaveBeenCalled();
  });

  it("should delete the category if it has no books", async () => {
    mockGetBooksbyCategory.mockResolvedValue([]);

   mockDeleteCategory.mockResolvedValue(undefined as any);

    await deleteCategoryS("category-1");

    expect(mockGetBooksbyCategory).toHaveBeenCalledWith("category-1");
    expect(mockDeleteCategory).toHaveBeenCalledWith("category-1");
  });
});
describe("updateCategoryS",()=>{
   
    it("should update the category if it exists",async()=>{
        const existingCategory = {
      id: "category-1",
      name: "Science Fiction",
      slug: "science-fiction",
      description: "Old description",
    };
     const updatedCategory = {
      ...existingCategory,
      description: "New description",
    };
    mockGetCategory.mockResolvedValue(existingCategory as any);
    mockUpdateCategory.mockResolvedValue(updatedCategory as any);
    const result=await updateCategoryS("science-fiction","New description")
    expect(mockGetCategory).toHaveBeenCalledWith("science-fiction");
    expect(mockUpdateCategory).toHaveBeenCalledWith("science-fiction", "New description");
    expect(result).toEqual(updatedCategory);
    })
    it("should throw an error if the category does not exist",async()=>{
        mockGetCategory.mockResolvedValue(null as any);
        await expect(
            updateCategoryS("unknown-category","New description")).rejects.toMatchObject({
                message:"Category Not Found"
            })
            expect(mockUpdateCategory).not.toHaveBeenCalled();
    })
})
})
  