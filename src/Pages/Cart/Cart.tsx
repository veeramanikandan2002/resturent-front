import { useEffect } from "react";
import { getAllCartItems } from "../../Services/cartService";

function Cart(){
  
  useEffect(()=>{
    const fetchData = async()=>{
      const res = await getAllCartItems();
      console.log(res);
    }
    fetchData();
  },[]);
  return (
    <>
    <h1>CART</h1>
    </>
  )
}
export default Cart;