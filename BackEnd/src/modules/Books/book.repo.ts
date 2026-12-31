import {prisma} from "../../config/prisma"
import { Prisma } from "../../generated/prisma/client";
import { bookI, editBookI, insertBookI, queryI } from "./book.types"
export const findBookByName=async(title:string)=>{
    return await prisma.book.findUnique({where:{title}})
}
export const insertBook = async (book: insertBookI) => {
   let p= new Prisma.Decimal(book.price)
  return await prisma.book.create({
    data: {...book,price:p,rate:{
      create:{}
    }},
  });
};
export const findBookById=async(id:string)=>{
  return await prisma.book.findUnique({
    where:{id} ,
    include:{category:{omit:{description:true}},rate:{select:{average:true,count:true}}}})
 
}
export const findOnlyBookById=async(id:string,tx:Prisma.TransactionClient=prisma)=>{
  return await tx.book.findUnique({where:{id}})
  
}
export const updateBook=async(book:insertBookI,id:string)=>{
  let p=new Prisma.Decimal(book.price)
  return await prisma.book.update({where:{id},data:{...book,price:p}})
    
}
export const incrementStock=async(bookId:string,quantity:number,tx:Prisma.TransactionClient=prisma)=>{
  return await tx.book.updateMany({
    where:{id:bookId},
    data:{stock:{increment:quantity}}
  })
  
}
export const deleteBook=async(id:string)=>{
    return await prisma.book.delete({where:{id}})
}
export const findBooks=async( skip: number=0,take: number=10,filter: Prisma.BookWhereInput,sort: Prisma.BookOrderByWithRelationInput[])=>{
  return await prisma.book.findMany({
  where: filter,
  include: {
    category: {
      omit:{
        description:true
      }
    },
  },
 skip,
    take,
    orderBy: sort,
});
   
}
export const getBooksCount=async(filter:any)=>{
  return await prisma.book.count({
    where:filter
  })
}
export const findOrderBooks=async(orderBooksIds:string[],tx:Prisma.TransactionClient=prisma)=>{
  return await tx.book.findMany({
    where:{id:{in:orderBooksIds}}
  })
}
export const updateStock=async(bookId:string,quantity:number,tx:Prisma.TransactionClient=prisma)=>{
    const result=await tx.book.updateMany({
      where:{id:bookId,
        stock:{gte:quantity}
      },
      data:{stock:{decrement:quantity}}
    })
    return result.count===1
}
export const getBooksbyCategory=async(category:string)=>{
    return await prisma.book.findMany({where:{categoryId:category}})
}
export const addRate = async (bookId: string, rate: number) => {
  const currentRate = await prisma.bookRate.findUnique({
    where: { bookId },
  });

  if (!currentRate) {
    throw new Error("Book rate not found");
  }

  const newCount = currentRate.count + 1;

  const newAverage =
    (currentRate.average * currentRate.count + rate) / newCount;

  return await prisma.bookRate.update({
    where: { bookId },
    data: {
      average: newAverage,
      count: newCount,
    },
  });
};
export const editRate=async(bookId:string,rate:number,oldRate:number)=>{
  const currentRate = await prisma.bookRate.findUnique({
    where: { bookId },
  });

  if (!currentRate) {
    throw new Error("Book rate not found");
  }
  const newAverage=
    (currentRate.average * currentRate.count - oldRate + rate) / currentRate.count
  return await prisma.bookRate.update({
    where: { bookId },
    data: {
      average: newAverage,
    },
  });
}

export const deleteRate = async (bookId: string, rate: number) => {
  const currentRate = await prisma.bookRate.findUnique({
    where: { bookId },
  });

  if (!currentRate) {
    throw new Error("Book rate not found");
  }
  const newAverage=
    (currentRate.average * currentRate.count - rate) / (currentRate.count-1)

  return await prisma.bookRate.update({
    where: { bookId },
    data: {
      average: newAverage,
      count: currentRate.count - 1,
    },
  });
};
export const booksCount=async()=>{
  return await prisma.book.count()
}
export const booksCountByDate=async(startDate:Date,endDate?:Date)=>{
  return await prisma.book.count({where:{createdAt:{gte:startDate,lt:endDate??new Date()}}})
}
export const booksCountWStock0=async()=>{
  return await prisma.book.count({where:{stock:0}})
}