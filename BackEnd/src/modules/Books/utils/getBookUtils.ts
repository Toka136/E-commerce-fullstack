import { Prisma } from "../../../generated/prisma/client"
import appError from "../../../utils/errorClass"
import { responseStatus } from "../../../utils/responseStatus"
import { getCategory } from "../../Categories/Category.repo"
import { queryI } from "../book.types"

export const DEFAULT_SORT = "newest"

export const SORTS: Record<string, Prisma.BookOrderByWithRelationInput[]> = {
  "price-asc":  [{ price: "asc" },  { id: "asc" }],
  "price-desc": [{ price: "desc" }, { id: "desc" }],
  "newest":     [{ createdAt: "desc" }, { id: "desc" }],
  "oldest":     [{ createdAt: "asc" },  { id: "asc" }],
  "title-asc":  [{ title: "asc" }, { id: "asc" }],
}

export const parsePagination = (q: queryI) => {
  const pageSize = Math.min(Math.max(Number(q.pageSize) || 4, 1), 50)
  const currentPage = Math.max(Number(q.currentPage) || 1, 1)
  return { pageSize, currentPage, skip: pageSize * (currentPage - 1) }
}

export const buildBookFilter = async (q: queryI): Promise<Prisma.BookWhereInput> => {
  const filter: Prisma.BookWhereInput = {}

  if (q.searchText) {
    filter.OR = [
      { title: { contains: q.searchText, mode: "insensitive" } },
      { author: { contains: q.searchText, mode: "insensitive" } },
      { description: { contains: q.searchText, mode: "insensitive" } },
    ]
  }

  if (q.category) {
    const category = await getCategory(q.category)
    if (!category) {
      throw new appError("Category Not Found", 404, responseStatus.FAILED)
    }
    filter.categoryId = category.id
  }

  if (q.minPrice || q.maxPrice) {
    filter.price = {}
    if (q.minPrice) filter.price.gte = Number(q.minPrice)
    if (q.maxPrice) filter.price.lte = Number(q.maxPrice)
  }

  return filter
}

export const buildCacheKey = (q: queryI, currentPage: number, pageSize: number, sortKey: string) =>
  [
    "books:list",
    currentPage,
    pageSize,
    q.searchText ?? "",
    q.category ?? "",
    q.minPrice ?? "",
    q.maxPrice ?? "",
    sortKey,
  ].join(":")