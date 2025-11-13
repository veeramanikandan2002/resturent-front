import { apiCall } from "./api";

export const addNewCart = async(body:any)=>{
    return apiCall('/cart/addNewItem','POST',body)
}

export const getAllCartItems = async()=>{
    return apiCall('/cart','GET');
}