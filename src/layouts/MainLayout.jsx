// Qui decidiamo la grafica del layout root, cioè quello principale.

// Uno dei tag più fondamentali è <Outlet/>: senza questo il router non potra graficare
//  le pages che vogliamo

import { Outlet, Link } from "react-router-dom";

export default function MainLayout(){
    return(
        <div>
            <nav style={{padding: "1rem", background: "#d5c0c0"}}>
                <Link to="/">Home</Link>
            </nav>
            <main style={{padding: "1rem"}}>
                <Outlet/>
            </main>
            <footer>
                <p>zona del footer (contatti, indirizzi ecc)</p>
            </footer>
        </div>
    );
}