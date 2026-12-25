import React from "react";
import Icon from "../Icon/Icon";
import "./Roadmap.css";

// Oldest first: the road runs from school to the current job.
const stops = [
  { icon: "school", when: "2015 – 2016", title: "Secondary (10th)" },
  { icon: "book", when: "2018 – 2019", title: "Senior Secondary (12th)" },
  { icon: "cap", when: "Aug 2019 – Oct 2022", title: "B.Sc Computer Science" },
  { icon: "award", when: "2022", title: "Certifications", points: ["Diploma in Full Stack Software Engineering", "Diploma in Computer Application (DCA)", "Add-On Program, HPKVN"] },
  { icon: "code", when: "Feb 2024 – Oct 2024", title: "Frontend Developer", place: "Eracom, Zirakpur (Punjab)", points: ["Built responsive, mobile-first layouts", "Created reusable components", "Improved page performance and load speed"] },
  { icon: "rocket", when: "Nov 2024 – Present", title: "Lead Frontend Developer", place: "Focalyt Skill Dev, Zirakpur (Punjab)", points: ["Led React.js frontend for a complete CRM system", "Built modular, reusable UI components", "Integrated REST APIs and AWS S3 file handling", "Improved performance and scalability"] },
];

// Geometry of the desktop road, in pixels. Must match Roadmap.css.
const GAP = 360;
const x = (i) => 200 + i * GAP;
const y = (i) => (i % 2 ? 290 : 230);
const WIDTH = x(stops.length - 1) + 200;
const path = stops.reduce(
  (d, _, i) => (i ? `${d} C ${x(i - 1) + GAP / 2} ${y(i - 1)}, ${x(i) - GAP / 2} ${y(i)}, ${x(i)} ${y(i)}` : `M 0 260 C 90 260, 110 ${y(0)}, ${x(0)} ${y(0)}`),
  ""
);

const Roadmap = () => (
  <section id="experience" className="scene panel road-scene">
    <div className="inner">
      <div className="copy road-head">
        <p className="badge reveal">My Journey</p>
        <h1 className="reveal">Experience <em>Roadmap</em></h1>
      </div>
      <div className="road">
        <div className="road-track" style={{ width: WIDTH }}>
          <svg width={WIDTH} height="520" viewBox={`0 0 ${WIDTH} 520`} aria-hidden="true">
            <path className="road-bg" d={path} />
            <path className="road-line" d={path} />
          </svg>
          <span className="road-marker" aria-hidden="true" />
          <span className="road-rail" aria-hidden="true" />
          <ol>
            {stops.map((stop, i) => (
              <li key={stop.title} className={`stop ${i % 2 ? "up" : "down"}`} style={{ "--x": `${x(i)}px`, "--y": `${y(i)}px` }}>
                <span className="node"><Icon name={stop.icon} size={26} /></span>
                <article className="tile">
                  <small>{stop.when}</small>
                  <h3>{stop.title}</h3>
                  {stop.place && <p>{stop.place}</p>}
                  {stop.points && <ul>{stop.points.map((t) => <li key={t}>{t}</li>)}</ul>}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default Roadmap;
