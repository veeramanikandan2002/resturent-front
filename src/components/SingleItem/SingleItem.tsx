import { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { getMenuById } from "../../Services/menuService";
import type { MenuItems } from "../../types/MenuItems";
import styles from "./SingleItem.module.css";
import Loader from "../Loader/Loader";
import { addNewCart } from "../../Services/cartService";

function SingleItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  // const location = useLocation();
  const [item, setItem] = useState<MenuItems | null>(null);
  const [loading, setLoading] = useState(true);
  const [totalPrice, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(1)
  //   Check if we came from /menu (for popup mode)
  //   const isPopup = location.state?.background;

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        const res = await getMenuById(id);
        setItem(res.data);
        setPrice(res?.data?.discount_price)
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const unitPrice = item?.discount_price ?? item?.item_price ?? 0;
  
  const handlerIncrease = () => {
    const netQty = quantity + 1;
    setQuantity(netQty);
    setPrice(unitPrice * netQty);
  }

  const handlerDecrease = () => {
    if (quantity > 1) {
      const netQty = quantity - 1
      setQuantity(netQty);
      setPrice(unitPrice * netQty);
    }
  };

  const addCart = async()=>{
    let payload = {
        productId:item?._id,
        quantity:quantity,
        total_price:totalPrice
    }
    console.log(payload);
    const updateData  = await addNewCart(payload);
    console.log(updateData);
  }

  const closePopup = () => navigate("/menu");

  if (!item) return null;

  return (
    <>
      {loading ? (<Loader />) : (
        <div className={styles.popupOverlay} onClick={closePopup}>
          <div
            className={styles.popupContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={closePopup}>
              ✕
            </button>

            <img
              src={item.item_img}
              alt={item.item_name}
              className={styles.image}
            />
            <div className={styles.foodDetails}>
              <h2>{item.item_name}</h2>
              <p className={styles.Price}><span>₹{item.item_price}</span> ₹{totalPrice}</p>
              <p className={styles.discription}>{item?.description}</p>
              <div className={styles.quantityBtn}>
                <button onClick={handlerDecrease}>-</button>
                <p>{quantity}</p>
                <button onClick={handlerIncrease}>+</button>
              </div>
              <button className={styles.ordreBtn} onClick={addCart}>Add to Cart</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SingleItem;
