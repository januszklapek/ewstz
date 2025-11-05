import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./scss/main.css";
import Mnie from "./components/Mnie";
import Hobby from "./components/Hobby";
import Navigation from "./components/Navigation";
import Linki from "./components/Ja";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
     <Navigation />
     <Routes>
        <Route path="/" element={<Linki />} />
        <Route path="/o_mnie" element={<Mnie />} />
        <Route path="/moje_hobby" element={<Hobby />} />
     </Routes>
   </BrowserRouter>
  </React.StrictMode>
);
