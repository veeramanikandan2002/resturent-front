import { apiCall } from "./api"; 

export const getAllMenu = async()=>{
    return apiCall('/menu','GET')
}

export const getMenuById = async(id:any)=>{
    return apiCall(`/menu/${id}`,'GET')
}