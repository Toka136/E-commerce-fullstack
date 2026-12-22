import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { deleteBook, findBookById, findBookByName, findBooks, getBooksCount, insertBook, updateBook } from "./book.repo";
import { editBookI,  queryI, addBookBodyI, insertBookI } from "./book.types";

import { getCategory } from "../Categories/Category.repo";
import { getBookReviews } from "../Reviews/review.repo";
import redis from "../../config/redis";
import invalidateCache from "../../utils/invalidateCache";
import { Prisma } from "../../generated/prisma/client";
import { deleteImage, uploadImage } from "../../utils/imageStorage";
import { buildBookFilter, buildCacheKey, DEFAULT_SORT, parsePagination, SORTS } from "./utils/getBookUtils";
export const addBook_S = async (body: addBookBodyI, file?: Express.Multer.File) => {
  if (!file) {
    throw new appError("Book Cover Image Is Required", 400, responseStatus.FAILED)
  }

  const bookCategory = await getCategory(body.slug)
  if (!bookCategory) {
    throw new appError("Category Not Found", 400, responseStatus.FAILED)
  }

  if (await findBookByName(body.title)) {
    throw new appError("Book Already Exists", 400, responseStatus.FAILED)
  }

  const image = await uploadImage(file, "books")

  let result
  try {
    result = await insertBook({
      title: body.title,
      author: body.author,
      categoryId: bookCategory.id,
      price: new Prisma.Decimal(body.price),
      description: body.description,
      stock: Number(body.stock),
      pages: Number(body.pages),
      coverImage: image.url,
      imagePublicId: image.publicId,
    })
  } catch (err) {
    await deleteImage(image.publicId)  
    throw err
  }

  await invalidateCache("books:list:")
  return result
}

export const editBook_S = async (body: editBookI, file?: Express.Multer.File) => {
  const book = await findBookById(body.id)
  if (!book) {
    throw new appError("Book Not Found", 400, responseStatus.FAILED)
  }

  let bookCategory = book.categoryId
  if (body.slug) {
    const category = await getCategory(body.slug)
    if (!category) {
      throw new appError("Category Not Found", 400, responseStatus.FAILED)
    }
    bookCategory = category.id
  }

  if (!file && !book.coverImage) {
    throw new appError("Book Cover Image Is Required", 400, responseStatus.FAILED)
  }

  const newBook: insertBookI = {
    title: book.title,
    author: body.author ?? book.author,
    categoryId: bookCategory,
    price: body.price != null ? new Prisma.Decimal(body.price) : book.price,
    description: body.description ?? book.description,
    stock: body.stock != null ? Number(body.stock) : book.stock,
    coverImage: book.coverImage,
    pages: body.pages != null ? Number(body.pages) : book.pages,
    imagePublicId: book.imagePublicId ?? "",
  }

  const image = file ? await uploadImage(file, "books") : undefined
  if (image) {
    newBook.coverImage = image.url
    newBook.imagePublicId = image.publicId
  }

  let result
  try {
    result = await updateBook(newBook, body.id)
  } catch (err) {
    await deleteImage(image?.publicId)  
    throw err
  }

  if (image) await deleteImage(book.imagePublicId)   

  await invalidateCache("books:list:")
  await invalidateCache(`book:${body.id}`)
  return result
}

export const deleteBook_S = async (id: string) => {
  const book = await findBookById(id)
  if (!book) {
    throw new appError("Book Not Found", 400, responseStatus.FAILED)
  }

  await deleteBook(id)
  await deleteImage(book.imagePublicId)

  await invalidateCache("books:list:")
  await invalidateCache(`book:${id}`)
}
export const getBook_S = async (id: string) => {
  const cachKey = `book:${id}`;
  const cachedBook = await redis.get(cachKey);

  if (cachedBook) {
    return typeof cachedBook === "string"
      ? JSON.parse(cachedBook)
      : cachedBook;
  }

  const book = await findBookById(id);

  if (!book) {
    throw new appError("Book Not Found", 400, responseStatus.FAILED);
  }

  const bookReviews = await getBookReviews(id);

  const data = { book, bookReviews };

  await redis.set(cachKey, JSON.stringify(data), { ex: 300 });

  return data;
};

export const getBooks_S = async (query: queryI) => {
  const { pageSize, currentPage, skip } = parsePagination(query)
  const sortKey = query.sort && query.sort in SORTS ? query.sort : DEFAULT_SORT
  const cacheKey = buildCacheKey(query, currentPage, pageSize, sortKey)

  const cached = await redis.get(cacheKey)
  if (cached) {
    return typeof cached === "string" ? JSON.parse(cached) : cached
  }

  const filter = await buildBookFilter(query)
  const [books, totalCount] = await Promise.all([
    findBooks(skip, pageSize, filter, SORTS[sortKey]!),
    getBooksCount(filter),
  ])

  const result = {
    books,
    currentPage,
    pageSize,
    totalPage: Math.ceil(totalCount / pageSize),
    totalCount,
  }

  await redis.set(cacheKey, JSON.stringify(result), { ex: 60 })
  return result
}