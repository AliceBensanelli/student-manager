// Questo file si occuperà di gestire la navigazione all'interno dell'applicativo.
//  La strutta che useremo sarà quella più moderna (nelle versioni vecchie trovate BrowserRouter)

import {createBrowserRouter} from "react-router-dom";
// Importo il layout globale
import MainLayout from "./layouts/MainLayout";
// Importo le page che vorro graficare mentre mi muovo nel sito
import StudentPage from "./pages/StudentPage";
import StudentDetailPage from "./pages/StudentDetailPage";

// Qui definiamo la mappa di navigazione, cioè spieghiamo cosa mostrare
//  in base a come cambia l'URL
export const router = createBrowserRouter([
    {
        // Route Principale (solitamente è sempre il layout root)
        element: <MainLayout/>,
        // Route Annidate (condividono il layout roote e vengono reindirizzate 
        //                  sul tag <Outlet/>, cioè dove dovranno comparire nel body)
        children:[
            {path: "/", element: <StudentPage/>},
            {path: "/students/:id", element: <StudentDetailPage/>}
        ]
    }
]);

