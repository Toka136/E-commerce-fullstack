import { BookDetails } from "../types/book";





export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);
}

export function formatPublishedDate(createdAt: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(createdAt));
}

export function stockLabel(book: Pick<BookDetails, "stock">): {
  label: string;
  tone: "in" | "low" | "out";
} {
  if (book.stock <= 0) return { label: "Out of stock", tone: "out" };
  if (book.stock <= 5) return { label: `Only ${book.stock} left`, tone: "low" };
  return { label: "In stock", tone: "in" };
}
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "";
  return (first + last).toUpperCase();
}
