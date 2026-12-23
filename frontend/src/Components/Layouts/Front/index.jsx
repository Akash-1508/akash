import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Cursor from "../../Cursor/Cursor";

const Front = () => (
  <div className="site">
    <Cursor />
    <Header />
    <main><Outlet /></main>
  </div>
);

export default Front;
