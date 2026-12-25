import gsap from "gsap";

// Desktop: draw the road, move the camera and pop each milestone in turn.
export function roadTimeline(tl, q) {
  const road = q(".road")[0];
  const track = q(".road-track")[0];
  const line = q(".road-line")[0];
  const marker = q(".road-marker")[0];
  const stops = q(".stop");
  const length = line.getTotalLength();
  const progress = { value: 0 };
  const travel = 3;

  const place = () => {
    const point = line.getPointAtLength(length * progress.value);
    marker.style.translate = `${point.x}px ${point.y}px`;
    // Keep the marker in the middle of the screen, without showing past the ends.
    const max = track.offsetWidth - road.clientWidth;
    gsap.set(track, { x: -gsap.utils.clamp(0, Math.max(max, 0), point.x - road.clientWidth / 2) });
  };
  place();

  tl.fromTo(line, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: travel, ease: "none" }, 0.2)
    .fromTo(progress, { value: 0 }, { value: 1, duration: travel, ease: "none", onUpdate: place }, 0.2);

  stops.forEach((stop, i) => {
    const at = 0.2 + (parseFloat(stop.style.getPropertyValue("--x")) / track.offsetWidth) * travel - 0.35;
    const dir = stop.classList.contains("up") ? -1 : 1;
    tl.from(stop.querySelector(".node"), { scale: 0, rotation: -180, duration: 0.3, ease: "back.out(2)" }, Math.max(at, 0))
      .from(stop.querySelector(".tile"), { y: 120 * dir, scale: 0.5, autoAlpha: 0, duration: 0.45, ease: "back.out(1.4)" }, Math.max(at, 0) + 0.05);
  });

  tl.to(q("#experience .inner"), { y: -90, scale: 1.12, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, travel + 0.7);
}

// Phone and tablet: a vertical road that grows as you scroll down.
export function roadMobile(q, d) {
  gsap.fromTo(q(".road-rail"), { scaleY: 0 }, {
    scaleY: 1, ease: "none",
    scrollTrigger: { trigger: q(".road-track")[0], start: "top 75%", end: "bottom 75%", scrub: 0.8 },
  });
  q(".stop").forEach((stop) => {
    const vars = (from) => ({ ...from, ease: "power2.out", scrollTrigger: { trigger: stop, start: "top 95%", end: "top 65%", scrub: 0.8 } });
    gsap.from(stop.querySelector(".node"), vars({ scale: 0, rotation: -180 }));
    gsap.from(stop.querySelector(".tile"), vars({ x: 140 * d, scale: 0.85, autoAlpha: 0 }));
  });
}
