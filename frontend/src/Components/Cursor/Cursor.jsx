import React, { useEffect, useRef } from "react";
import "./Cursor.css";

const HOVER = "a, button, .tile, .stack li";

const Cursor = () => {
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    // Only for a real mouse; touch screens keep their normal behaviour.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const html = document.documentElement;
    const pos = { x: -100, y: -100 };
    const lag = { ...pos };
    let frame;

    const move = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      html.classList.add("has-cursor");
      dot.current.style.translate = `${pos.x}px ${pos.y}px`;
      const field = e.target.closest("input, textarea");
      html.classList.toggle("cursor-field", !!field);
      html.classList.toggle("cursor-hover", !!e.target.closest(HOVER) && !field);
    };
    const down = () => html.classList.add("cursor-down");
    const up = () => html.classList.remove("cursor-down");
    const leave = () => html.classList.remove("has-cursor");
    const follow = () => {
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      ring.current.style.translate = `${lag.x}px ${lag.y}px`;
      frame = requestAnimationFrame(follow);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    html.addEventListener("pointerleave", leave);
    follow();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      html.removeEventListener("pointerleave", leave);
      html.classList.remove("has-cursor", "cursor-hover", "cursor-down", "cursor-field");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
};

export default Cursor;
