import * as z from "zod"
export const addBookSchema=z.object({
    title:z.string().min(3),
    author:z.string().min(3),
    description:z.string().min(3),
    price:z.coerce.number().positive(),
    stock:z.coerce.number().int().min(0),
    image:z.string().min(3).optional(),
    slug:z.string().min(1),
    pages:z.coerce.number().int().min(1)
})
export const updateBookSchema=z.object({
    id:z.string().min(1),
    title:z.string().min(3).optional(),
    author:z.string().min(3).optional(),
    description:z.string().min(3).optional(),
    price:z.coerce.number().positive().optional(),
    stock:z.coerce.number().int().min(0).optional(),
    image:z.string().min(3).optional(),
    coverImage:z.string().min(3).optional(),
    slug:z.string().min(1).optional(),
    pages:z.coerce.number().int().min(1).optional()
})