// Svuotiamo del codice orginale (utile in casi semplici) e scriviamo un codice di esempio
//  più ottimale per progetti reali e complessi

import React from "react";
import ReactDOM from "react-dom/client";
import {RouterProvider} from "react-router-dom";
import {router} from "./router";
//import "./styles/main.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
);
