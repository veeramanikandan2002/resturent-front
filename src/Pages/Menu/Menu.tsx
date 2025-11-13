import { useEffect,useState } from "react";
import { getAllMenu } from "../../Services/menuService";
import MenuCard from "../../components/MenuCard/MenuCard";
import type { MenuItems } from "../../types/MenuItems";
import { useNavigate } from "react-router-dom";
import styles from '../Menu/Menu.module.css';
import Loader from "../../components/Loader/Loader";
function Menu(){
  const [menuData,setMenuData] = useState<MenuItems[]>([]);
  const [loading,setLoading] = useState(true);

   useEffect(()=>{
    const fetchData = async ()=>{
      const res = await getAllMenu();
       setMenuData(res.data);
       setLoading(false);
    }
      fetchData();
    },[]);
    
    const navigate = useNavigate()
    const handleItemClick = (id:string)=>{
      navigate(`/menu/${id}`, { state: { background: true } });
    }
  return (
   
    <>{loading ?(<Loader/>)

      :( <div className={styles.container}>
      {menuData.map((item)=>(
       <div key={item._id} onClick={() => handleItemClick(item._id)} className={styles.cardContainer}>
          <MenuCard items={item} />
        </div>
    ))}
    </div>)
}
    </>
  )
}
export default Menu;