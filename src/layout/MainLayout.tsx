import { Outlet } from "react-router-dom";
import Header from '../components/Header/Header.tsx';
import Footer from '../components/Footer/Footer.tsx';
function MainLayout(){
    return(
        <>
        <Header/>
        <main style={{padding:'50px'}}>
        <Outlet/>
        </main>
        <Footer/>
        </>
    )
}
export default MainLayout;