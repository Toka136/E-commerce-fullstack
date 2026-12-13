
export  async function authFetch(url:RequestInfo,options:RequestInit){
    let response=await fetch(url,{
        ...options,
        credentials:"include"
    })
    if(response.status===401||response.status===500){
        const refreshResponse=await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth/refreshToken`,{
            method:"POST",
            credentials:"include"
        })
        if(refreshResponse.ok)
        {
            response=await fetch(url,{
        ...options,
        credentials:"include"
        })

        }
    }
    return response
}