const BASE_URL = "http://localhost:3000";

export async function  apiCall(endpoint:string,method:any, data?:any){
    const options: RequestInit = {
        method,
        headers: { "Content-Type": "application/json" },
    };

    if(data){
        options.body = JSON.stringify(data);
    }
    const response = await fetch(`${BASE_URL}${endpoint}`, options);

     if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Something went wrong");
  }
   console.log(response.json)
  return response.json();
}