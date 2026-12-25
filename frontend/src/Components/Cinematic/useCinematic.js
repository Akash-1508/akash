import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { roadTimeline, roadMobile } from "../Roadmap/roadAnimations";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// How each section arrives.
// Each section has its own entrance.
const enters = {
  about: { x: -120, rotationY: 25 },
  experience: { y: 90, rotationX: -30 },
  projects: { y: 160, rotationY: -35, scale: 0.85 },
  services: { z: -500, rotationX: 45 },
  skills: { scale: 0.2, rotation: -40 },
  contact: { y: 100, scale: 0.9 },
};

export default function useCinematic() {
  const root = useRef(null);
  const lenisRef = useRef(null);
  const { pathname, key } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.075 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e) => {
      root.current?.style.setProperty("--px", e.clientX / window.innerWidth - 0.5);
      root.current?.style.setProperty("--py", e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(root);

    const ids = ["home", ...Object.keys(enters)];
    const spy = (id) => (self) => document.querySelector(`[data-nav="${id}"]`)?.classList.toggle("on", self.isActive);

    // Phones and tablets: every element animates as it reaches the screen.
    const small = (query, phone) => mm.add(`${query} and (prefers-reduced-motion: no-preference)`, () => {
      const nav = document.querySelector(".header nav");
      ids.forEach((id) => {
        ScrollTrigger.create({
          trigger: q(`#${id}`)[0], start: "top center", end: "bottom center",
          onToggle: (self) => {
            spy(id)(self);
            const link = document.querySelector(`[data-nav="${id}"]`);
            if (self.isActive && link) nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2, behavior: "smooth" });
          },
        });
      });
      const d = phone ? 0.6 : 1;
      const enter = (targets, from) => q(targets).forEach((el, i) => {
        gsap.from(el, {
          ...(typeof from === "function" ? from(i) : from), autoAlpha: 0, transformPerspective: 900, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 100%", end: "top 62%", scrub: 0.6 },
        });
      });
      const side = (i) => (i % 2 ? 1 : -1);

      // Hero: zoom into the island while the clouds rush past.
      const hero = q(".hero")[0];
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: hero, start: "top top", end: "bottom 20%", scrub: 0.8 } })
        .to(q(".hero .art"), { scale: 1.7, y: 120 * d, autoAlpha: 0 }, 0)
        .to(q(".hero .copy"), { y: -80 * d, autoAlpha: 0 }, 0)
        .to(q(".cloud"), { scale: 5, autoAlpha: 0.9 }, 0);

      enter(".panel .copy > .reveal:not(h1)", (i) => ({ x: side(i) * 200 * d, rotationY: side(i) * 40 }));
      // Titles land like a movie title card.
      enter(".panel h1", { scale: 2.6, y: 40, rotationX: -70, filter: "blur(8px)" });

      // Each scene tips away into the distance as it leaves the screen.
      ["about", "experience", "services", "skills"].forEach((id) => {
        gsap.to(q(`#${id} .inner`), {
          scale: 0.72, rotationX: 38, autoAlpha: 0, transformPerspective: 800, transformOrigin: "50% 100%", ease: "power1.in",
          scrollTrigger: { trigger: q(`#${id}`)[0], start: "bottom 60%", end: "bottom 12%", scrub: 0.6 },
        });
      });
      enter(".panel .art img", { scale: 0.15, rotation: -30, y: 220 * d });
      enter("#about .stats span", (i) => ({ y: 50 + 30 * i, scale: 0.7 }));
      roadMobile(q, d);
      enter("#services .tile", (i) => ({ x: side(i) * 320 * d, rotation: side(i) * 45, scale: 0.5 }));
      enter("#skills .tile", (i) => ({ scale: 0.1, rotation: side(i) * 120, y: 140 * d }));
      enter("#contact form, #contact .info li", { y: 140 * d, rotationX: -60 });

      // Projects: pinned side-scrolling gallery, like desktop.
      root.current.classList.add("swipe");
      const cards = q("#projects .project");
      const shift = (last) => {
        const shown = cards.filter((c) => !c.hidden);
        const c = shown[last ? shown.length - 1 : 0];
        return window.innerWidth / 2 - (c.offsetLeft + c.offsetWidth / 2);
      };
      gsap.fromTo(q("#projects .cards"), { x: () => shift(false) }, {
        x: () => shift(true), ease: "none",
        scrollTrigger: { trigger: q("#projects")[0], start: "top 70px", end: "+=200%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      gsap.to(q(".sky"), { scale: 1.3, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1 } });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => root.current?.classList.remove("swipe");
    });
    small("(max-width: 640px)", true);
    small("(min-width: 641px) and (max-width: 1100px)", false);

    mm.add("(min-width: 1101px) and (prefers-reduced-motion: no-preference)", () => {
      root.current.classList.add("cine");
      // Shrink a section's content if the screen is too short for it.
      const fit = () => q(".scene.panel .inner").forEach((el) => {
        el.style.zoom = 1;
        el.style.zoom = Math.min(1, window.innerHeight / el.offsetHeight);
      });
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      // Scenes are stacked, so only the one on screen may receive the mouse.
      const live = (id) => (self) => q(`#${id}`)[0].classList.toggle("live",
        self.isActive || (id === "home" && self.progress === 0) || (id === "contact" && self.progress === 1));
      const scene = (id, length) => gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          id, trigger: q(`#${id}`)[0], start: "top top", end: `+=${length}%`,
          pin: true, scrub: 1, invalidateOnRefresh: true, onToggle: spy(id), onUpdate: live(id), onRefresh: live(id),
        },
      });
      const items = (id, sel) => q(`#${id} ${sel}`);
      const copy = (tl, id) => tl.from(items(id, ".copy .reveal"), { x: -160, autoAlpha: 0, stagger: 0.05, duration: 0.5 }, 0);
      const art = (tl, id) => tl.from(items(id, ".art img"), { y: 260, scale: 0.3, rotation: -12, autoAlpha: 0, duration: 0.8 }, 0);
      const inner = (id) => items(id, ".inner");
      const iris = (tl, id) => tl.fromTo(inner(id), { clipPath: "circle(100% at 50% 50%)" }, { clipPath: "circle(0% at 50% 50%)", duration: 0.6, ease: "power2.in" });

      // Hero: the camera flies into the island through the clouds.
      scene("home", 120)
        .to(q(".hero .copy"), { x: -300, autoAlpha: 0, duration: 0.6 }, 0.1)
        .to(q(".stack-wrap, .scroll-cue"), { y: 200, autoAlpha: 0, duration: 0.5 }, 0)
        .to(q(".hero .art"), { scale: 2.8, xPercent: -35, y: 120, filter: "blur(10px)", duration: 1, ease: "power2.in" }, 0)
        .to(q(".cloud"), { scale: 7, autoAlpha: 1, duration: 1 }, 0)
        .to(q(".hero"), { autoAlpha: 0, duration: 0.3 }, 0.85);

      // About: flies in from depth, then folds back like a book cover.
      let tl = scene("about", 170);
      copy(tl, "about"); art(tl, "about");
      tl.to(inner("about"), { y: -120, scale: 0.85, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 1.4);

      // Experience: the camera travels along the road while it is being drawn.
      tl = scene("experience", 320);
      copy(tl, "experience");
      roadTimeline(tl, q);

      // Projects: cards arrive in 3D and the gallery travels sideways; iris close.
      const cards = q("#projects .project");
      const shift = (last) => {
        const shown = cards.filter((c) => !c.hidden);
        const c = shown[last ? shown.length - 1 : 0];
        return window.innerWidth / 2 - (c.offsetLeft + c.offsetWidth / 2);
      };
      tl = scene("projects", 300);
      copy(tl, "projects");
      tl.from(items("projects", ".filters"), { x: 160, autoAlpha: 0, duration: 0.5 }, 0);
      tl.from(cards, { rotationY: -70, z: -600, autoAlpha: 0, transformPerspective: 1000, stagger: 0.1, duration: 0.5 }, 0)
        .fromTo(q("#projects .cards"), { x: () => shift(false) }, { x: () => shift(true), duration: 2, ease: "none" }, 0.5);
      iris(tl, "projects");

      // Services: cards are thrown onto the table, then burst apart.
      tl = scene("services", 220);
      copy(tl, "services"); art(tl, "services");
      tl.from(items("services", ".tile"), { y: () => window.innerHeight, rotation: (i) => (i % 2 ? -40 : 40), stagger: 0.18, duration: 0.5 }, 0.1)
        .to(items("services", ".tile"), { x: (i) => ((i % 3) - 1) * 900, y: (i) => (i < 3 ? -600 : 600), rotation: (i) => (i % 2 ? 90 : -90), autoAlpha: 0, duration: 0.6, ease: "power2.in" }, "+=0.5")
        .to(inner("services"), { autoAlpha: 0, duration: 0.3 }, "-=0.3");

      // Skills: a 3D vortex settles into the grid, then spins away.
      tl = scene("skills", 240);
      copy(tl, "skills"); art(tl, "skills");
      tl.from(items("skills", ".tile"), { x: (i) => Math.sin(i * 0.7) * 500, y: (i) => Math.cos(i * 0.7) * 320, scale: 0.2, rotation: (i) => (i % 2 ? 200 : -200), autoAlpha: 0, stagger: 0.02, duration: 0.6 }, 0)
        .to(inner("skills"), { rotation: 25, scale: 0.1, autoAlpha: 0, duration: 0.7, ease: "power2.in" }, "+=0.5");

      // Contact: the iris opens and the robot rises.
      tl = scene("contact", 100);
      tl.fromTo(inner("contact"), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(100% at 50% 50%)", duration: 1 });
      copy(tl, "contact"); art(tl, "contact");

      const hero = q(".hero")[0];
      const move = (e) => {
        hero.style.setProperty("--mx", e.clientX / window.innerWidth - 0.5);
        hero.style.setProperty("--my", e.clientY / window.innerHeight - 0.5);
      };
      hero.addEventListener("pointermove", move);
      gsap.to(q(".sky"), { scale: 1.3, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1.5 } });
      ScrollTrigger.refresh();
      return () => {
        hero.removeEventListener("pointermove", move);
        ScrollTrigger.removeEventListener("refreshInit", fit);
        root.current?.classList.remove("cine");
      };
    });

    // The hero entrance waits until the loader has gone.
    const intro = gsap.from(q(".hero .copy > *"), { y: 60, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: "power3.out", paused: true });
    const start = () => intro.play();
    if (window.siteLoaded || !document.getElementById("loader")) start();
    else window.addEventListener("loader:done", start, { once: true });
  }, { scope: root });

  // Keeps the existing nav routes: /about, /projects, etc. scroll to their section.
  useEffect(() => {
    const id = pathname.slice(1) === "home" ? "" : pathname.slice(1);
    const el = id && document.getElementById(id);
    const st = id && ScrollTrigger.getById(id);
    // For a pinned scene, land where its content has fully arrived.
    const at = { about: 0.6, experience: 0.12, projects: 0.3, services: 0.55, skills: 0.55, contact: 1 };
    const target = st ? st.start + (st.end - st.start) * at[id] : el || 0;
    lenisRef.current?.resize();
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.8, offset: target && window.innerWidth <= 1100 ? -60 : 0 });
    else if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, key]);

  return root;
}
