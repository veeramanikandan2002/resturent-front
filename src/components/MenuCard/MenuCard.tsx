import type { MenuItems } from '../../types/MenuItems';
import styles from './MenuCard.module.css'
function MenuCard({items}: { items: MenuItems }){
    return(
        <>
         
           <div className={styles.imageContainer}>
            <img src={items?.item_img} alt="item img" />
           </div>
           <div className={styles.foodDetails}>
            <h3>{items?.item_name}</h3>
            <p className={styles.Price}><span>₹{items.item_price}</span> ₹{items?.discount_price}</p>
            <p className={styles.discription}>{items?.description}</p>
           </div>
         
        </>
    )
    
}
export default MenuCard;