import { describe, expect, it } from "vitest";
import { addBookSchema, updateBookSchema } from "../../modules/Books/book.validation";

describe("Book Validation Schemas", () => {
  describe("addBookSchema", () => {
    it("should accept valid FormData string values and coerce numbers", () => {
      const result = addBookSchema.safeParse({
        title: "Clean Code",
        author: "Robert Martin",
        description: "A handbook of agile software craftsmanship",
        price: "29.99",
        stock: "15",
        pages: "464",
        slug: "programming",
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.price).toBe(29.99);
        expect(result.data.stock).toBe(15);
        expect(result.data.pages).toBe(464);
        expect(result.data.slug).toBe("programming");
      }
    });

    it("should reject missing slug", () => {
      const result = addBookSchema.safeParse({
        title: "Clean Code",
        author: "Robert Martin",
        description: "A handbook",
        price: 29.99,
        stock: 10,
        pages: 464,
      });

      expect(result.success).toBe(false);
    });

    it("should reject non-positive price or negative stock", () => {
      expect(
        addBookSchema.safeParse({
          title: "Clean Code",
          author: "Robert Martin",
          description: "A handbook",
          price: 0,
          stock: 10,
          pages: 464,
          slug: "programming",
        }).success
      ).toBe(false);

      expect(
        addBookSchema.safeParse({
          title: "Clean Code",
          author: "Robert Martin",
          description: "A handbook",
          price: 10,
          stock: -1,
          pages: 464,
          slug: "programming",
        }).success
      ).toBe(false);
    });
  });

  describe("updateBookSchema", () => {
    it("should accept partial updates when id is provided", () => {
      const result = updateBookSchema.safeParse({
        id: "book-123",
        price: "19.50",
        stock: "5",
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.id).toBe("book-123");
        expect(result.data.price).toBe(19.5);
        expect(result.data.stock).toBe(5);
      }
    });

    it("should reject updates without id", () => {
      const result = updateBookSchema.safeParse({
        title: "Updated Title",
      });

      expect(result.success).toBe(false);
    });
  });
});
