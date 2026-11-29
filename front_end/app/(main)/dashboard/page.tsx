import Dashboard from "@/features/userDashboard/components/Dashboard";
interface urlParams {
 searchParams:Promise<{pageSize?:number,currentPage?:number,searchText?:string,category?:string}>
}
export default async function Home(urlParams:urlParams) {
  const params=await urlParams.searchParams
  
  return (
    <>
 
   
    <Dashboard
      pageSize={"3"}
      currentPage={params.currentPage?.toString()??"1"}
      searchText={params.searchText}
      category={params.category??"All"} 
    />
    </>
  );
}
