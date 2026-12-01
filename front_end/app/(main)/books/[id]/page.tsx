import BookDetail from "@/features/booksStore/components/bookDetails";
import { getBookA } from "@/features/userDashboard/api/getBook"

export const generatMetadata=async ({params}:{params:{id:string}})=>{
    const id=params.id;
    const book=await getBookA(id);
    return{
        title:book.data.book.title,
        description:book.data.book.description
    }
}
type params={
        params:Promise<{id:string}>
    }
export default async function BookDeatils({params}:params){
    const id=(await params).id
    const book=await getBookA(id);
    return(
        <BookDetail book={book.data.book} bookReviews={book.data.bookReviews}/>
    )
}
