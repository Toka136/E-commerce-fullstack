export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface GetCategoriesResponse {
  data: {
    categories: Category[];
    currentPage:number,
    totalCount:number,
    totalPages:number
  }
  status: string;
  message: string;
}

export interface Category{
    id: string,
    name: string,
    description: string,
    slug: string,
}

export interface AddCategoryReq{
   name:string,
   description?:string
}
export interface editCategoryT {
  name: string;
  description?: string;
}