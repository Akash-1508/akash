import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Cursor from "../../Cursor/Cursor";

// Tells the hovered card where the mouse is, for the spotlight effect.
const spotlight = (e) => {
  const card = e.target.closest?.(".tile, .stats span, .info li");
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--sx", `${e.clientX - box.left}px`);
  card.style.setProperty("--sy", `${e.clientY - box.top}px`);
};

// Phones have no hover, so a tap plays the same effect for a moment.
const tap = (e) => {
  if (e.pointerType === "mouse") return;
  const el = e.target.closest?.(".tile:not(form), .stats span, .info li, .socials a, .node, .stack li, .btn");
  if (!el) return;
  spotlight(e);
  el.classList.add("tapped");
  setTimeout(() => el.classList.remove("tapped"), 700);
};

const Front = () => {
  useEffect(() => {
    window.addEventListener("pointermove", spotlight);
    window.addEventListener("pointerdown", tap);
    return () => {
      window.removeEventListener("pointermove", spotlight);
      window.removeEventListener("pointerdown", tap);
    };
  }, []);

  return (
  <div className="site">
    <Cursor />
    <Header />
    <main><Outlet /></main>
  </div>
  );
};

export default Front;
