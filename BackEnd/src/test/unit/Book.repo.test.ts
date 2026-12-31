import { vi,describe, beforeAll, it, expect, beforeEach, } from "vitest";
import { Prisma } from "../../generated/prisma/client";
import { insertBookI } from "../../modules/Books/book.types";
import { booksCount, booksCountByDate, deleteBook, findBookById, findBookByName, findBooks, findOnlyBookById, findOrderBooks, getBooksbyCategory, getBooksCount, incrementStock, insertBook, updateBook, updateStock } from "../../modules/Books/book.repo";


const {mockBook}=vi.hoisted(()=>({
  mockBook:{
    create:vi.fn(),
    findUnique:vi.fn(),
    findMany: vi.fn(),
    delete: vi.fn(),
    update: vi.fn(),
    count: vi.fn(),
    updateMany:vi.fn()
  }
}))
const mockBookData:insertBookI={
   title:"book",
   author:"author",
   price:new Prisma.Decimal(100),
   description:"description",
   coverImage:"image",
   stock:10,
   imagePublicId:"1",
   pages:10,
   categoryId:"1"
}
const mockCreatedBook={
  id:"1",
  ...mockBookData,
  rate:{average:0,count:0}
}
vi.mock("../../config/prisma",()=>({
  prisma:{
    book:mockBook
  }
}))
describe("Book Repo", () => {
  beforeEach(()=>{
    vi.clearAllMocks()
  })
  describe("insertBook",()=>{
    it("should create a book and return it",async()=>{
      
      mockBook.create.mockResolvedValue(mockCreatedBook)
      const result=await insertBook(mockBookData)
      expect(mockBook.create).toHaveBeenCalledWith({
        data:{ ...mockBookData,
        rate:{create:{}}}
      })
      expect(result).toEqual(mockCreatedBook)
    })

  })
  describe("findBookByName",()=>{
    it("should find a book by name and return it",async()=>{
      mockBook.findUnique.mockResolvedValue(mockCreatedBook)
      const book=await findBookByName("book")
      expect(book).toEqual(mockCreatedBook)
      expect(mockBook.findUnique).toHaveBeenCalledWith({where:{title:"book"}})
     
    })
    it("should return null if the book does not exist",async()=>{
      mockBook.findUnique.mockResolvedValue(null)
      const book=await findBookByName("undefined")
      expect(book).toEqual(null)
       expect(mockBook.findUnique).toHaveBeenCalledWith({where:{title:"undefined"}})

    })
  })
  describe("findBookById",()=>{
    it("should find a book by id and return it with category and rate",async()=>{
      const mockFullBook={
        ...mockCreatedBook,
        category: {
            id: "category-1",
            name: "Science Fiction",
            slug: "science-fiction",
        }
      }
      mockBook.findUnique.mockResolvedValue(mockFullBook)
      const book=await findBookById("1")
      expect(book).toEqual(mockFullBook)
       expect(mockBook.findUnique).toHaveBeenCalledWith({where:{id:"1"},
      include: {
            category: {
            omit: {
                description: true,
            },
            },
            rate: {
            select: {
                average: true,
                count: true,
            },
            },
        },})
    })
    it("should return null if the book does not exist", async () => {
        mockBook.findUnique.mockResolvedValue(null);

        const result = await findBookById("unknown-id");

        expect(mockBook.findUnique).toHaveBeenCalledWith({
        where: { id: "unknown-id" },
        include: {
            category: {
            omit: {
                description: true,
            },
            },
            rate: {
            select: {
                average: true,
                count: true,
            },
            },
        },
        });

        expect(result).toBeNull();
    });
  })
  describe("findOnlyBookById", () => {
    it("should find a book by id using prisma by default", async () => {
    mockBook.findUnique.mockResolvedValue(mockCreatedBook);

    const result = await findOnlyBookById("1");

    expect(result).toEqual(mockCreatedBook);

    expect(mockBook.findUnique).toHaveBeenCalledWith({
      where: { id: "1" },
    });
    });
     it("should use transaction client if provided",async()=>{
      const mockTx={
        book:{
          findUnique:vi.fn().mockResolvedValue(mockCreatedBook)
        }
      }
      const result = await findOnlyBookById("1",mockTx as any);
       expect(result).toEqual(mockCreatedBook);
       expect(mockTx.book.findUnique).toHaveBeenCalledWith({
        where:{id:"1"}
       })
       expect(mockBook.findUnique).not.toHaveBeenCalled()
     })


  })
  describe("updateBook", () => {
  it("should update a book and return the updated book", async () => {
    const updatedBook = {
      ...mockCreatedBook,
      title: "updated book",
    };

    const updateData = {
      ...mockBookData,
      title: "updated book",
    };

    mockBook.update.mockResolvedValue(updatedBook);

    const result = await updateBook(updateData, "1");

    expect(result).toEqual(updatedBook);

    expect(mockBook.update).toHaveBeenCalledWith({
      where: { id: "1" },
      data: updateData,
    });
  });
  });
  describe("incrementStock", () => {
  it("should increment book stock using prisma by default", async () => {
    mockBook.updateMany.mockResolvedValue({ count: 1 });

    const result = await incrementStock("1", 5);

    expect(result).toEqual({ count: 1 });

    expect(mockBook.updateMany).toHaveBeenCalledWith({
      where: { id: "1" },
      data: {
        stock: { increment: 5 },
      },
    });
  });

  it("should use transaction client if provided", async () => {
    const mockTx = {
      book: {
        updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      },
    };

    const result = await incrementStock(
      "1",
      5,
      mockTx as any
    );

    expect(result).toEqual({ count: 1 });

    expect(mockTx.book.updateMany).toHaveBeenCalledWith({
      where: { id: "1" },
      data: {
        stock: { increment: 5 },
      },
    });

    expect(mockBook.updateMany).not.toHaveBeenCalled();
  });
  });
  describe("deleteBook", () => {
  it("should delete a book and return it", async () => {
    mockBook.delete.mockResolvedValue(mockCreatedBook);

    const result = await deleteBook("1");

    expect(result).toEqual(mockCreatedBook);

    expect(mockBook.delete).toHaveBeenCalledWith({
      where: { id: "1" },
    });
  });
  });
  describe("findBooks", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should find books based on provided params", async () => {
    const mockBooks = [mockCreatedBook];

    const skip = 10;
    const take = 5;

    const filter = {
      categoryId: "1",
    };

    const sort = [{ createdAt: "desc" }] as any;

    mockBook.findMany.mockResolvedValue(mockBooks);

    const result = await findBooks(skip, take, filter, sort);

    expect(result).toEqual(mockBooks);

    expect(mockBook.findMany).toHaveBeenCalledWith({
      where: filter,
      include: {
        category: {
          omit: {
            description: true,
          },
        },
      },
      skip,
      take,
      orderBy: sort,
    });
  });


  it("should return an empty array if no books are found", async () => {
    mockBook.findMany.mockResolvedValue([]);
    const skip = 10;
    const take = 5;

    const filter = {
      categoryId: "1",
    };

    const sort = [{ createdAt: "desc" }] as any;
    const result = await findBooks(skip, take, filter, sort);

    expect(result).toEqual([]);
  });
});
  describe("getBooksCount", () => {
  it("should return the number of books matching the filter", async () => {
    mockBook.count.mockResolvedValue(5);

    const filter = {
      categoryId: "1",
    };

    const result = await getBooksCount(filter);

    expect(result).toBe(5);

    expect(mockBook.count).toHaveBeenCalledWith({
      where: filter,
    });
  });
  });
  describe("findOrderBooks", () => {
  it("should find books using the provided ids", async () => {
    const mockBooks = [mockCreatedBook];

    mockBook.findMany.mockResolvedValue(mockBooks);

    const result = await findOrderBooks(["1", "2"]);

    expect(result).toEqual(mockBooks);

    expect(mockBook.findMany).toHaveBeenCalledWith({
      where: {
        id: {
          in: ["1", "2"],
        },
      },
    });
  });

  it("should use transaction client if provided", async () => {
    const mockTx = {
      book: {
        findMany: vi.fn().mockResolvedValue([mockCreatedBook]),
      },
    };

    const result = await findOrderBooks(
      ["1"],
      mockTx as any
    );

    expect(result).toEqual([mockCreatedBook]);

    expect(mockTx.book.findMany).toHaveBeenCalledWith({
      where: {
        id: {
          in: ["1"],
        },
      },
    });

    expect(mockBook.findMany).not.toHaveBeenCalled();
  });
  });
  describe("getBooksbyCategory", () => {
  it("should return books belonging to a category", async () => {
    const mockBooks = [mockCreatedBook];

    mockBook.findMany.mockResolvedValue(mockBooks);

    const result = await getBooksbyCategory("1");

    expect(result).toEqual(mockBooks);

    expect(mockBook.findMany).toHaveBeenCalledWith({
      where: {
        categoryId: "1",
      },
    });
  });

  it("should return an empty array if category has no books", async () => {
    mockBook.findMany.mockResolvedValue([]);

    const result = await getBooksbyCategory("999");

    expect(result).toEqual([]);
  });
  });
  describe("booksCount", () => {
  it("should return total number of books", async () => {
    mockBook.count.mockResolvedValue(10);

    const result = await booksCount();

    expect(result).toBe(10);

    expect(mockBook.count).toHaveBeenCalledWith();
  });
  });
  describe("booksCountByDate", () => {
  it("should return books created within the given date range", async () => {
    const startDate = new Date("2026-01-01");
    const endDate = new Date("2026-02-01");

    mockBook.count.mockResolvedValue(5);

    const result = await booksCountByDate(
      startDate,
      endDate
    );

    expect(result).toBe(5);

    expect(mockBook.count).toHaveBeenCalledWith({
      where: {
        createdAt: {
          gte: startDate,
          lt: endDate,
        },
      },
    });
  });
  });
  describe("updateStock", () => {
    it("should return true if stock is successfully decremented", async () => {
      mockBook.updateMany.mockResolvedValue({count:1})
      const result=await updateStock("1",3)
      expect(result).toEqual(true)
      expect(mockBook.updateMany).toHaveBeenCalledWith({
        where:{
          id:"1",
          stock:{gte:3}
        },
        data:{
          stock:{decrement:3}}})
    })
     it("should return false if stock is insufficient", async () => {
    mockBook.updateMany.mockResolvedValue({ count: 0 });

    const result = await updateStock("1", 100);

    expect(result).toBe(false);
  });

  it("should use transaction client if provided", async () => {
    const mockTx = {
      book: {
        updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      },
    };

    const result = await updateStock(
      "1",
      5,
      mockTx as any
    );

    expect(result).toBe(true);

    expect(mockTx.book.updateMany).toHaveBeenCalled();

    expect(mockBook.updateMany).not.toHaveBeenCalled();
  });
  })
})