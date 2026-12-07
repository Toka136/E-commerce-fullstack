import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  addBook_S,
  deleteBook_S,
  editBook_S,
  getBook_S,
  getBooks_S,
} from "../../modules/Books/book.service";

import type { addBookBodyI, editBookI, insertBookI } from "../../modules/Books/book.types";
import { Prisma } from "../../generated/prisma/client";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";

// ==========================================
// MOCKS
// ==========================================

const {
  mockGetCategory,
  mockFindBookByName,
  mockInsertBook,
  mockFindBookById,
  mockUpdateBook,
  mockDeleteBook,
  mockFindBooks,
  mockGetBooksCount,
  mockGetBookReviews,
  mockRedisGet,
  mockRedisSet,
  mockInvalidateCache,
  mockUploadToCloudinary,
  mockCloudinaryDestroy,
} = vi.hoisted(() => ({
  mockGetCategory: vi.fn(),
  mockFindBookByName: vi.fn(),
  mockInsertBook: vi.fn(),
  mockFindBookById: vi.fn(),
  mockUpdateBook: vi.fn(),
  mockDeleteBook: vi.fn(),
  mockFindBooks: vi.fn(),
  mockGetBooksCount: vi.fn(),
  mockGetBookReviews: vi.fn(),
  mockRedisGet: vi.fn(),
  mockRedisSet: vi.fn(),
  mockInvalidateCache: vi.fn(),
  mockUploadToCloudinary: vi.fn(),
  mockCloudinaryDestroy: vi.fn(),
}));

// Repositories

vi.mock("../../modules/Categories/Category.repo", () => ({
  getCategory: mockGetCategory,
}));

vi.mock("../../modules/Books/book.repo", () => ({
  findBookByName: mockFindBookByName,
  insertBook: mockInsertBook,
  findBookById: mockFindBookById,
  updateBook: mockUpdateBook,
  deleteBook: mockDeleteBook,
  findBooks: mockFindBooks,
  getBooksCount: mockGetBooksCount,
}));

vi.mock("../../modules/Reviews/review.repo", () => ({
  getBookReviews: mockGetBookReviews,
}));

// Redis

vi.mock("../../config/redis", () => ({
  default: {
    get: mockRedisGet,
    set: mockRedisSet,
  },
}));

// Cache invalidation

vi.mock("../../utils/invalidateCache", () => ({
  default: mockInvalidateCache,
}));

// Cloudinary upload

vi.mock("../../utils/uploadToCloudinary", () => ({
  uploadToCloudinary: mockUploadToCloudinary,
}));
vi.mock("../../config/cloudinaryconfig", () => ({
  default: {
    uploader: {
      destroy: mockCloudinaryDestroy,
    },
  },
}));

beforeEach(() => {
  vi.clearAllMocks();

});

const existingBook = {
  id: "1",
  title: "Old Book",
  author: "Old Author",
  categoryId: "category-1",
  price:new Prisma.Decimal(100),
  description: "Old description",
  stock: 10,
  coverImage: "https://example.com/old-book.jpg",
  imagePublicId: "books/old-book",
  pages: 100,
};
const existingBookWMoreInfo={
  ...existingBook,
   category: {
      id: "category-1",
      name: "Science Fiction",
      slug: "science-fiction",
    },
     rate:{average:0,count:0}
}
const bookReviews = [
  {
    id: "1",
    bookId: "1",
    userId: "1",
    rating: 5,
    review: "Great book!",
  },
];
const mockBooks = [
  {
    id: "1",
    title: "Book One",
    author: "Author One",
    price: 100,
    description: "First book",
    stock: 10,
    categoryId: "category-1",
    category: {
      id: "category-1",
      name: "Science Fiction",
      slug: "science-fiction",
    },
  },
  {
    id: "2",
    title: "Book Two",
    author: "Author Two",
    price: 200,
    description: "Second book",
    stock: 5,
    categoryId: "category-1",
    category: {
      id: "category-1",
      name: "Science Fiction",
      slug: "science-fiction",
    },
  },
];
const category = {
  id: "category-1",
  name: "Programming",
  slug: "programming",
};
const existingBookWithoutImage = {
  ...existingBook,
  coverImage: "",
  imagePublicId: "",
};

const uploadedImage = {
  secure_url: "https://example.com/book.jpg",
  public_id: "books/book-1",
};

const newUploadedImage = {
  secure_url: "https://example.com/new-book.jpg",
  public_id: "books/new-book-1",
};
const file = {
  buffer: Buffer.from("fake image"),
} as Express.Multer.File;

  describe("getBook_S", () => {
     const cachedData = {
      book: existingBookWMoreInfo,
      bookReviews,
    };
     it("should return the book and reviews from cache", async () => {
     
      mockRedisGet.mockResolvedValue(cachedData)
      const result=await getBook_S("1");
      expect(result).toEqual(cachedData)
      expect(mockRedisGet).toHaveBeenCalledWith("book:1")
      expect (mockFindBookById).not.toHaveBeenCalled()
      expect (mockGetBookReviews).not.toHaveBeenCalled()
      expect (mockRedisSet).not.toHaveBeenCalled()
     })
     it("should parse cached JSON string", async () => {
        mockRedisGet.mockResolvedValue(JSON.stringify(cachedData));

        const result = await getBook_S("1");

        expect(result).toEqual(
          JSON.parse(JSON.stringify(cachedData))
        );

        expect(mockRedisGet).toHaveBeenCalledWith("book:1");
      });
     it("should throw an error if the book does not exist", async () => {
        mockFindBookById.mockResolvedValue(null)
        mockRedisGet.mockResolvedValue(null);
        await expect(getBook_S("1")).rejects.toThrow(
          new appError("Book Not Found", 400, responseStatus.FAILED))
         expect(mockRedisGet).toHaveBeenCalledWith("book:1");
         expect(mockFindBookById).toHaveBeenCalledWith("1");
         expect(mockGetBookReviews).not.toHaveBeenCalled();
         expect(mockRedisSet).not.toHaveBeenCalled();
      })
      it("should return the book and reviews from the database and cache the result", async () => {
        mockRedisGet.mockResolvedValue(null)
        mockFindBookById.mockResolvedValue(existingBookWMoreInfo)
        mockGetBookReviews.mockResolvedValue(bookReviews)
        const result=await getBook_S("1")
        expect(result).toEqual(cachedData)
        expect(mockRedisGet).toHaveBeenCalledWith("book:1")
        expect(mockFindBookById).toHaveBeenCalledWith("1");
        expect(mockGetBookReviews).toHaveBeenCalledWith("1");
        expect(mockRedisSet).toHaveBeenCalledWith("book:1",JSON.stringify(result),{ex:300})
      })

  })
  describe("getBooks_S", () => {
    beforeEach(() => {
      mockRedisGet.mockResolvedValue(null);
  
      mockFindBooks.mockResolvedValue(mockBooks);
  
      mockGetBooksCount.mockResolvedValue(20);
    });
    it("should return books with default pagination and sorting", async () => {
      const result=await getBooks_S({})
      expect(mockFindBooks).toHaveBeenCalledWith(
         expect.objectContaining({
        pageSize: 4,
      }),
        0,
        {},
        [{ createdAt: "desc" }, { id: "desc" }]
      )
      expect(mockGetBooksCount).toHaveBeenCalledWith({});
       expect(result).toEqual({
            books: mockBooks,
            currentPage: 1,
            pageSize: 4,
            totalPage: 5,
            totalCount: 20,
          });
      
          expect(mockRedisSet).toHaveBeenCalledWith(
            "books:list:1:4:::::newest",
            JSON.stringify(result),
            { ex: 60 }
          );

    })
     it("should apply custom pagination", async () => {
        const result = await getBooks_S({
          currentPage: 3,
          pageSize: 5,
        });
    
        expect(mockFindBooks).toHaveBeenCalledWith(
          expect.objectContaining({
            pageSize: 5,
          }),
          10,
          {},
          [{ createdAt: "desc" }, { id: "desc" }]
        );
    
        expect(result).toEqual({
          books: mockBooks,
          currentPage: 3,
          pageSize: 5,
          totalPage: 4,
          totalCount: 20,
        });
      });

  it("should filter books by search text", async () => {
    await getBooks_S({
      searchText: "JavaScript",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {
        OR: [
          {
            title: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
          {
            author: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
        ],
      },
      [{ createdAt: "desc" }, { id: "desc" }]
    );

    expect(mockGetBooksCount).toHaveBeenCalledWith({
      OR: [
        {
          title: {
            contains: "JavaScript",
            mode: "insensitive",
          },
        },
        {
          author: {
            contains: "JavaScript",
            mode: "insensitive",
          },
        },
        {
          description: {
            contains: "JavaScript",
            mode: "insensitive",
          },
        },
      ],
    });
  });
   // ----------------------------------------
  // CATEGORY
  // ----------------------------------------

  it("should filter books by category", async () => {
    mockGetCategory.mockResolvedValue(category);

    await getBooks_S({
      category: "programming",
    });

    expect(mockGetCategory).toHaveBeenCalledWith(
      "programming"
    );

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {
        categoryId: category.id,
      },
      [{ createdAt: "desc" }, { id: "desc" }]
    );

    expect(mockGetBooksCount).toHaveBeenCalledWith({
      categoryId: category.id,
    });
  });

  it("should throw an error if the category does not exist", async () => {
    mockGetCategory.mockResolvedValue(null);

    await expect(
      getBooks_S({
        category: "unknown-category",
      })
    ).rejects.toThrow(new appError("Category Not Found",400,responseStatus.FAILED));

    expect(mockGetCategory).toHaveBeenCalledWith(
      "unknown-category"
    );

    expect(mockFindBooks).not.toHaveBeenCalled();
    expect(mockGetBooksCount).not.toHaveBeenCalled();
    expect(mockRedisSet).not.toHaveBeenCalled();
  });

  // ----------------------------------------
  // PRICE FILTERS
  // ----------------------------------------

  it("should filter books by minimum and maximum price", async () => {
    await getBooks_S({
      minPrice: 100,
      maxPrice: 500,
    });

    const expectedFilter = {
      price: {
        gte: 100,
        lte: 500,
      },
    };

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      expectedFilter,
      [{ createdAt: "desc" }, { id: "desc" }]
    );

    expect(mockGetBooksCount).toHaveBeenCalledWith(
      expectedFilter
    );
  });

  it("should filter books by minimum price only", async () => {
    await getBooks_S({
      minPrice: 100,
    });

    const expectedFilter = {
      price: {
        gte: 100,
      },
    };

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      expectedFilter,
      [{ createdAt: "desc" }, { id: "desc" }]
    );

    expect(mockGetBooksCount).toHaveBeenCalledWith(
      expectedFilter
    );
  });

  it("should filter books by maximum price only", async () => {
    await getBooks_S({
      maxPrice: 500,
    });

    const expectedFilter = {
      price: {
        lte: 500,
      },
    };

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      expectedFilter,
      [{ createdAt: "desc" }, { id: "desc" }]
    );

    expect(mockGetBooksCount).toHaveBeenCalledWith(
      expectedFilter
    );
  });

  // ----------------------------------------
  // SORTING
  // ----------------------------------------

  it("should sort books by price ascending", async () => {
    await getBooks_S({
      sort: "price-asc",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ price: "asc" }, { id: "asc" }]
    );
  });

  it("should sort books by price descending", async () => {
    await getBooks_S({
      sort: "price-desc",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ price: "desc" }, { id: "desc" }]
    );
  });

  it("should sort books by newest", async () => {
    await getBooks_S({
      sort: "newest",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ createdAt: "desc" }, { id: "desc" }]
    );
    expect(mockRedisGet).toHaveBeenCalledWith(
      "books:list:1:4:::::newest"
    );
  });

  it("should sort books by oldest", async () => {
    await getBooks_S({
      sort: "oldest",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ createdAt: "asc" }, { id: "asc" }]
    );

    expect(mockRedisGet).toHaveBeenCalledWith(
      "books:list:1:4:::::oldest"
    );
  });

  it("should sort books by title ascending", async () => {
    await getBooks_S({
      sort: "title-asc",
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ title: "asc" }, { id: "asc" }]
    );
  });

  it("should use default sorting for an unknown sort value", async () => {
    await getBooks_S({
      sort: "invalid-sort" as any,
    });

    expect(mockFindBooks).toHaveBeenCalledWith(
      expect.objectContaining({
        pageSize: 4,
      }),
      0,
      {},
      [{ createdAt: "desc" }, { id: "desc" }]
    );
  });
   // ----------------------------------------
    // REDIS CACHE
    // ----------------------------------------
  
    it("should return cached books without querying the database", async () => {
      const cachedData = {
        books: mockBooks,
        currentPage: 1,
        pageSize: 4,
        totalPage: 5,
        totalCount: 20,
      };
  
      mockRedisGet.mockResolvedValue(cachedData);
  
      const result = await getBooks_S({});
  
      expect(mockRedisGet).toHaveBeenCalledWith(
        "books:list:1:4:::::newest"
      );
  
      expect(result).toEqual(cachedData);
  
      expect(mockFindBooks).not.toHaveBeenCalled();
      expect(mockGetBooksCount).not.toHaveBeenCalled();
      expect(mockRedisSet).not.toHaveBeenCalled();
    });
  
    it("should parse cached JSON string", async () => {
      const cachedData = {
        books: mockBooks,
        currentPage: 1,
        pageSize: 4,
        totalPage: 5,
        totalCount: 20,
      };
  
      mockRedisGet.mockResolvedValue(
        JSON.stringify(cachedData)
      );
  
      const result = await getBooks_S({});
  
      expect(result).toEqual(cachedData);
  
      expect(mockFindBooks).not.toHaveBeenCalled();
      expect(mockGetBooksCount).not.toHaveBeenCalled();
      expect(mockRedisSet).not.toHaveBeenCalled();
    });
  
    // ----------------------------------------
    // EMPTY RESULTS
    // ----------------------------------------
  
    it("should return empty books when no books are found", async () => {
      mockFindBooks.mockResolvedValue([]);
      mockGetBooksCount.mockResolvedValue(0);
  
      const result = await getBooks_S({});
  
      expect(result).toEqual({
        books: [],
        currentPage: 1,
        pageSize: 4,
        totalPage: 0,
        totalCount: 0,
      });
  
      expect(mockRedisSet).toHaveBeenCalledWith(
        "books:list:1:4:::::newest",
        JSON.stringify(result),
        { ex: 60 }
      );
    });
  
    it("should return zero total pages when the total count is zero", async () => {
      mockFindBooks.mockResolvedValue([]);
      mockGetBooksCount.mockResolvedValue(0);
  
      const result = await getBooks_S({
        currentPage: 2,
        pageSize: 5,
      });
  
      expect(result.totalPage).toBe(0);
      expect(result.totalCount).toBe(0);
      expect(result.currentPage).toBe(2);
      expect(result.pageSize).toBe(5);
    });
  
    // ----------------------------------------
    // COMBINED FILTERS
    // ----------------------------------------
  
    it("should apply search, category and price filters together", async () => {
      mockGetCategory.mockResolvedValue(category);
  
      await getBooks_S({
        searchText: "JavaScript",
        category: "programming",
        minPrice: 100,
        maxPrice: 500,
      });
  
      const expectedFilter = {
        OR: [
          {
            title: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
          {
            author: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: "JavaScript",
              mode: "insensitive",
            },
          },
        ],
        categoryId: "category-1",
        price: {
          gte: 100,
          lte: 500,
        },
      };
  
      expect(mockFindBooks).toHaveBeenCalledWith(
        expect.objectContaining({
          pageSize: 4,
        }),
        0,
        expectedFilter,
        [{ createdAt: "desc" }, { id: "desc" }]
      );
  
      expect(mockGetBooksCount).toHaveBeenCalledWith(
        expectedFilter
      );
    });
  }
  )
  describe("deleteBook_S", () => {
   
  it("should throw an error if the book does not exist", async () => {
    mockFindBookById.mockResolvedValue(null);
    await expect(deleteBook_S("1")).rejects.toThrow(
    new appError("Book Not Found",400,responseStatus.FAILED))
    expect(mockFindBookById).toHaveBeenCalledWith("1");
    expect(mockDeleteBook).not.toHaveBeenCalled()
    expect(mockCloudinaryDestroy).not.toHaveBeenCalled()
    expect(mockInvalidateCache).not.toHaveBeenCalled()
      
  })
  it("should delete the book and its image successfully", async () => {
     mockFindBookById.mockResolvedValue(existingBook);
    await deleteBook_S("1")
    expect(mockFindBookById).toHaveBeenCalledWith("1");
    expect(mockDeleteBook).toHaveBeenCalledWith("1");
    expect(mockCloudinaryDestroy).toHaveBeenCalledWith(existingBook.imagePublicId);
    expect(mockInvalidateCache).toHaveBeenCalledWith("books:list:")
    expect(mockInvalidateCache).toHaveBeenCalledWith( "book:1");
  })
   it("should delete the book without deleting an image if imagePublicId is empty", async () => {
     mockFindBookById.mockResolvedValue(existingBookWithoutImage);
    await deleteBook_S("1")
    expect(mockFindBookById).toHaveBeenCalledWith("1");
    expect(mockDeleteBook).toHaveBeenCalledWith("1");
    expect(mockCloudinaryDestroy).not.toHaveBeenCalled()
    expect(mockInvalidateCache).toHaveBeenCalledWith("books:list:")
    expect(mockInvalidateCache).toHaveBeenCalledWith( "book:1");
   })
  })
  describe('addBook_S', () => {
    const body:addBookBodyI={
        title: "Clean Code",
        author: "Robert C. Martin",
        slug: "programming",
        price: new Prisma.Decimal(100),
        description: "A programming book",
        stock: 10,
        pages: 300,
        coverImage:""
      } 

       const bodyWithImage:addBookBodyI={
        ...body,
        coverImage:"image.png"
       }
        const createdBook = {
             id: "book-1",
             title: body.title,
             author: body.author,
             categoryId: category.id,
             price: 100,
             description: body.description,
             stock: 10,
             coverImage: uploadedImage.secure_url,
             pages: 300,
             imagePublicId: uploadedImage.public_id,
           };
    it("should throw an error if no image is provided", async () => {
    await expect(addBook_S(body)).rejects.toThrow( new appError("Book Cover Image Is Required",400,responseStatus.FAILED ))
    expect(mockGetCategory).not.toHaveBeenCalled();
    expect(mockFindBookByName).not.toHaveBeenCalled();
    expect(mockUploadToCloudinary).not.toHaveBeenCalled();
    expect(mockInsertBook).not.toHaveBeenCalled();
    })
     it("should throw an error if the category does not exist", async () => {
        mockGetCategory.mockResolvedValue(null);
    
        await expect(addBook_S(body, file)).rejects.toThrow(
          "Category Not Found"
        );
    
        expect(mockGetCategory).toHaveBeenCalledWith(body.slug);
        expect(mockFindBookByName).not.toHaveBeenCalled();
        expect(mockUploadToCloudinary).not.toHaveBeenCalled();
        expect(mockInsertBook).not.toHaveBeenCalled();
      });
       it("should throw an error if the book already exists", async () => {
        mockGetCategory.mockResolvedValue(category)
        mockFindBookByName.mockResolvedValue(existingBook)
        await expect(addBook_S(bodyWithImage,file)).rejects.toThrow(new appError("Book Already Exists",400,responseStatus.FAILED))
         expect(mockUploadToCloudinary).not.toHaveBeenCalled();
        expect(mockInsertBook).not.toHaveBeenCalled();
        expect(mockInvalidateCache).not.toHaveBeenCalled();
       })
        it("should upload the image and create the book successfully", async () => {
           mockGetCategory.mockResolvedValue(category);
           mockFindBookByName.mockResolvedValue(null);
           mockUploadToCloudinary.mockResolvedValue(uploadedImage);
           mockInsertBook.mockResolvedValue(createdBook);
           const result = await addBook_S(body, file);
           expect(mockGetCategory).toHaveBeenCalledWith(body.slug);
           expect(mockFindBookByName).toHaveBeenCalledWith(
             body.title
           );
       
           expect(mockUploadToCloudinary).toHaveBeenCalledWith(
             file.buffer,
             "books"
           );
    expect(mockInvalidateCache).toHaveBeenCalledWith("books:list:");
    expect(result).toEqual(createdBook);
    expect(mockCloudinaryDestroy).not.toHaveBeenCalled();
    expect(mockInsertBook).toHaveBeenCalledWith({
      title: body.title,
      author: body.author,
      categoryId: category.id,
      price: new Prisma.Decimal(body.price),
      description: body.description,
      stock: 10,
      coverImage: uploadedImage.secure_url,
      pages: 300,
      imagePublicId: uploadedImage.public_id,
    })
          })
          it("should throw an error if image upload fails", async () => {
              mockGetCategory.mockResolvedValue(category);
              mockFindBookByName.mockResolvedValue(null);
          
              mockUploadToCloudinary.mockRejectedValue(
                new Error("Cloudinary upload failed")
              );
          
              await expect(addBook_S(body, file)).rejects.toThrow(
                "Cloudinary upload failed"
              );
          
              expect(mockInsertBook).not.toHaveBeenCalled();
              expect(mockCloudinaryDestroy).not.toHaveBeenCalled();
              expect(mockInvalidateCache).not.toHaveBeenCalled();
            });
          
            it("should delete the uploaded image if database insertion fails", async () => {
              mockGetCategory.mockResolvedValue(category);
              mockFindBookByName.mockResolvedValue(null);
              mockUploadToCloudinary.mockResolvedValue(uploadedImage);
          
              mockInsertBook.mockRejectedValue(
                new Error("Database error")
              );
          
              await expect(addBook_S(body, file)).rejects.toThrow(
                "Database error"
              );
          
              expect(mockCloudinaryDestroy).toHaveBeenCalledWith(
                uploadedImage.public_id
              );
          
              expect(mockInvalidateCache).not.toHaveBeenCalled();
            });

   })
  describe("editBook_S", () => {
    const body: editBookI = {
      id: "1",
      title: "Updated Book",
      author: "Updated Author",
      price: new Prisma.Decimal(150),
      description: "Updated description",
      stock: 20,
      pages: 200,
      slug: "programming",
    };
  
    it("should throw an error if the book does not exist", async () => {
      mockFindBookById.mockResolvedValue(null);
  
      await expect(editBook_S(body, file)).rejects.toThrow( new appError("Book Not Found",400,responseStatus.FAILED)
      );
  
      expect(mockFindBookById).toHaveBeenCalledWith("1");
      expect(mockGetCategory).not.toHaveBeenCalled();
      expect(mockUpdateBook).not.toHaveBeenCalled();
    });
  
    it("should throw an error if the category does not exist", async () => {
      mockFindBookById.mockResolvedValue(existingBook);
      mockGetCategory.mockResolvedValue(null);
  
      await expect(editBook_S(body, file)).rejects.toThrow( new appError("Category Not Found",400,responseStatus.FAILED)
      );
  
      expect(mockGetCategory).toHaveBeenCalledWith("programming");
  
      expect(mockUpdateBook).not.toHaveBeenCalled();
      expect(mockUploadToCloudinary).not.toHaveBeenCalled();
    });
  
    it("should throw an error if the book has no old image and no new image is provided", async () => {
      mockFindBookById.mockResolvedValue( existingBookWithoutImage);
       mockGetCategory.mockResolvedValue(category);
  
      await expect(editBook_S(body)).rejects.toThrow(
        "Book Cover Image Is Required"
      );
  
      expect(mockUpdateBook).not.toHaveBeenCalled();
      expect(mockUploadToCloudinary).not.toHaveBeenCalled();
    });
     it("should update the book successfully with a new image", async () => {
        mockFindBookById.mockResolvedValue(existingBook);
        mockGetCategory.mockResolvedValue(category);
        mockUploadToCloudinary.mockResolvedValue(uploadedImage);
    
        const updatedBook:insertBookI = {
          ...existingBook,
          author: "Updated Author",
          price: new Prisma.Decimal(150),
          description: "Updated description",
          stock: 20,
          coverImage: uploadedImage.secure_url,
          imagePublicId: uploadedImage.public_id,
          pages: 200,
        };
    
        mockUpdateBook.mockResolvedValue(updatedBook);
    
        const result = await editBook_S(body, file);
    
        expect(mockFindBookById).toHaveBeenCalledWith("1");
    
        expect(mockGetCategory).toHaveBeenCalledWith("programming");
        expect(mockUploadToCloudinary).toHaveBeenCalledWith(file.buffer,"books");
    
        const expectedUpdatedData ={
          title: "Old Book",
          author: "Updated Author",
          categoryId: "category-1",
          description: "Updated description",
          price: new Prisma.Decimal(150),
          stock: 20,
          coverImage: uploadedImage.secure_url,
          imagePublicId: uploadedImage.public_id,
          pages: 200,
        }
      expect(mockUpdateBook).toHaveBeenCalledWith(expectedUpdatedData,"1")
    
    
        // Old image should be deleted after successful update.
        expect(mockCloudinaryDestroy).toHaveBeenCalledWith(
          "books/old-book"
        );
    
        expect(mockInvalidateCache).toHaveBeenCalledWith(
          "books:list:"
        );
    
        expect(mockInvalidateCache).toHaveBeenCalledWith(
          "book:1"
        );
    
        expect(result).toEqual(updatedBook);
      });
        it("should update the book without uploading a new image", async () => {
          mockFindBookById.mockResolvedValue(existingBook);
      
          const updatedBook = {
            ...existingBook,
            author: "Updated Author",
          };
      
          mockUpdateBook.mockResolvedValue(updatedBook);
      
          const result = await editBook_S({
            id: "1",
            author: "Updated Author",
          });
      
          expect(mockUploadToCloudinary).not.toHaveBeenCalled();
      
          expect(mockUpdateBook).toHaveBeenCalledWith(
            expect.objectContaining({
              title: "Old Book",
              author: "Updated Author",
              coverImage: existingBook.coverImage,
              imagePublicId: existingBook.imagePublicId,
              categoryId: existingBook.categoryId,
            }),
            "1"
          );
      
          expect(mockCloudinaryDestroy).not.toHaveBeenCalled();
      
          expect(mockInvalidateCache).toHaveBeenCalledWith(
            "books:list:"
          );
      
          expect(mockInvalidateCache).toHaveBeenCalledWith(
            "book:1"
          );
      
          expect(result).toEqual(updatedBook);
        });
      
        it("should preserve existing values when optional fields are not provided", async () => {
          mockFindBookById.mockResolvedValue(existingBook);
          mockUpdateBook.mockResolvedValue(existingBook);
      
          await editBook_S({
            id: "1",
          }); 
      
          const updateData = {
            title: existingBook.title,
            author: existingBook.author,
            categoryId: existingBook.categoryId,
            description: existingBook.description,
             price: new Prisma.Decimal(existingBook.price),
            stock: existingBook.stock,
            coverImage: existingBook.coverImage,
            imagePublicId: existingBook.imagePublicId,
            pages: existingBook.pages,
          }
          expect( mockUpdateBook).toHaveBeenCalledWith(updateData,"1")
      
        });
      
        it("should update the category only when a new slug is provided", async () => {
          mockFindBookById.mockResolvedValue(existingBook);
      
          mockGetCategory.mockResolvedValue({
            ...category,
            id: "category-2",
          });
      
          mockUpdateBook.mockResolvedValue({
            ...existingBook,
            categoryId: "category-2",
          });
      
          await editBook_S({
            id: "1",
            slug: "programming",
          });
      
          expect(mockGetCategory).toHaveBeenCalledWith(
            "programming"
          );
      
          expect(mockUpdateBook).toHaveBeenCalledWith(
            expect.objectContaining({
              categoryId: "category-2",
            }),
            "1"
          );
        });
      
        it("should delete the newly uploaded image if database update fails", async () => {
          mockFindBookById.mockResolvedValue(existingBook);
          mockGetCategory.mockResolvedValue(category);
      
          mockUploadToCloudinary.mockResolvedValue(
            newUploadedImage
          );
      
          mockUpdateBook.mockRejectedValue(
            new Error("Database update failed")
          );
      
          await expect(editBook_S(body, file)).rejects.toThrow(
            "Database update failed"
          );
      
          expect(mockCloudinaryDestroy).toHaveBeenCalledWith(
            newUploadedImage.public_id
          );
      
          expect(mockCloudinaryDestroy).not.toHaveBeenCalledWith(
            existingBook.imagePublicId
          );
      
          expect(mockInvalidateCache).not.toHaveBeenCalled();
        });
  })
