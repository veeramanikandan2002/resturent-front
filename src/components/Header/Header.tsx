import styles from './Header.module.css';
import { NavLink } from 'react-router-dom';
function Header() {
    return (
        <>
            <div className={styles.container}>
                <h3 className={styles.name}><NavLink to='/'>Leo Resturent</NavLink></h3>
                <ul >
                    <li><NavLink to='/'className={({isActive})=>(isActive?styles.active:'')} >Home</NavLink></li>
                    <li><NavLink to='/menu' className={({isActive})=>(isActive?styles.active:'')}>Menu</NavLink></li>
                    <li><NavLink to='/cart' className={({isActive})=>(isActive?styles.active:'')}>Cart</NavLink></li>
                </ul>
            </div>
        </>
    )
}
export default Header;