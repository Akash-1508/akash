import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import sky from "../../Assets/homepage/home-bg.webp";
import Picture from "../../Components/Picture/Picture";
import homeBgWebp from "../../Assets/homepage/home-bg.webp";
import homeBgPng from "../../Assets/homepage/home-bg.png";
import islandWebp from "../../Assets/homepage/Island-1.webp";
import islandPng from "../../Assets/homepage/Island-1.png";
import about from "../../Assets/sections/about-cut.webp";
import servicesArt from "../../Assets/sections/services-cut.webp";
import skillsArt from "../../Assets/sections/skills-cut.webp";
import contactArt from "../../Assets/sections/contact-cut.webp";
import focalyt from "../../Assets/sections/focalyt.jpeg";
import innobotics from "../../Assets/sections/innobotics.png";
import itTech from "../../Assets/sections/projects-cut.webp";
import dairy from "../../Assets/sections/project-dairy.webp";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Roadmap from "../../Components/Roadmap/Roadmap";
import Icon from "../../Components/Icon/Icon";
import useCinematic from "../../Components/Cinematic/useCinematic";
import { icons } from "../../Assets/icons";
import "./Home.Module.css";
import "../../Components/Cinematic/Cinematic.css";

const EMAIL = "akashgaurav140@gmail.com";
const socials = [["GitHub", "https://github.com/Akash-1508", "github"], ["Email", `mailto:${EMAIL}`, "mail"]];
// name, type, filter, screenshot, live URL (paste yours in the last slot)
const projects = [
  ["CRM System Dashboard", "Student, course, attendance and file management. React, Node.js, MongoDB.", "CRM", focalyt, "https://focalyt.com/"],
  ["Innobotics", "Responsive web app with modern UI and smooth interactions.", "Websites", innobotics, "https://www.innobotics.in/"],
  ["IT Tech", "Reusable components and responsive layouts in React and Tailwind CSS.", "Websites", itTech, "https://it-tech-three.vercel.app/"],
  ["Dairy Farm System", "React Native app for daily expenses and operational records.", "Mobile", dairy, ""],
];
const services = [["code", "Frontend Development"], ["layers", "Full Stack Development"], ["cloud", "API Integration"], ["devices", "Responsive Web Design"], ["palette", "UI/UX Optimization"], ["wrench", "Maintenance & Support"]];
const skills = ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Material UI", "Bootstrap", "Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL", "AWS S3", "Git & GitHub", "Postman", "VS Code", "Cypress (Basics)", "API Testing", "SDLC", "Responsive Design"];

const Socials = () => (
  <p className="socials">{socials.map(([n, url, mark]) => <a key={n} aria-label={n} href={url} target="_blank" rel="noreferrer"><Icon name={mark} /></a>)}</p>
);

const Section = ({ id, badge, title, accent, sub, art, children }) => (
  <section id={id} className="scene panel">
    <div className="inner">
      <div className="copy">
        <p className="badge reveal">{badge}</p>
        <h1 className="reveal">{title} <em>{accent}</em></h1>
        <h2 className="reveal">{sub}</h2>
        {children}
      </div>
      {art}
    </div>
  </section>
);

const Art = ({ src, alt }) => <div className="art"><img src={src} alt={alt} /></div>;

const stack = [
  [icons.react, "React.js"],
  [icons.tailwind, "Tailwind CSS"],
  [icons.node, "Node.js"],
  [icons.mongodb, "MongoDB"],
];

const Home = () => {
  const root = useCinematic();
  const [filter, setFilter] = useState("All");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState("");
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter]);
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setNote("Email service key is missing. Add it to send messages from this form.");
      return;
    }
    setSending(true);
    setNote("");
    data.append("access_key", accessKey);
    data.append("subject", "Portfolio enquiry");
    data.append("from_name", "Portfolio contact form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await res.json();
      if (!result.success) throw new Error(result.message || "Send failed");
      form.reset();
      setNote("Message sent. I will get back to you soon.");
    } catch {
      setNote("Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div ref={root} className="journey">
      <div className="sky" style={{ backgroundImage: `url(${sky})` }} aria-hidden="true" />
    <section id="home" className="hero">
      <div className="hero-bg-wrap">
        <Picture
          webp={homeBgWebp}
          png={homeBgPng}
          alt=""
          className="hero-bg"
          loading="eager"
          fetchPriority="high"
          width={1672}
          height={941}
        />
      </div>
      <span className="cloud cloud-l" />
      <span className="cloud cloud-r" />
      {stack.map(([icon, name], i) => (
        <img key={name} src={icon.webp} alt="" className={`floater f${i}`} />
      ))}
      <div className="copy">
        <p className="badge">Available for new projects</p>
        <h1>Hi, I'm<br /><em>Akash</em> Gaurav</h1>
        <h2>Full Stack Developer · <em>MERN</em> Stack</h2>
        <p>I build modern, responsive and scalable web applications with creativity and code.</p>
        <div className="actions">
          <Link to="/projects" className="btn primary">🚀 Explore my work</Link>
          <Link to="/contact" className="btn">▶ Let's talk</Link>
        </div>
        <Socials />
      </div>
      <div className="art">
        {["a", "b", "c"].map((c) => (
          <Picture
            key={c}
            webp={islandWebp}
            png={islandPng}
            alt=""
            className={`mini ${c}`}
            loading="lazy"
            width={1536}
            height={1024}
          />
        ))}
        <Picture
          webp={islandWebp}
          png={islandPng}
          alt="Akash coding with a robot on a floating island with a cabin and waterfall"
          className="main-island"
          loading="eager"
          width={1536}
          height={1024}
        />
      </div>
      <Link to="/about" className="scroll-cue"><i />Scroll to explore</Link>
      <div className="stack-wrap">
        <ul className="stack">
          {stack.map(([icon, name]) => (
            <li key={name}>
              <Picture {...icon} width={512} height={512} loading="eager" />
              {name}
            </li>
          ))}
        </ul>
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 20C180 0 300 55 520 50S900 100 1100 70S1330 20 1440 10V90H0Z" />
      </svg>
    </section>
      <Section id="about" badge="Know About Me" title="About" accent="Me" sub="Developer • Problem Solver • Lifelong Learner"
        art={<Art src={about} alt="Akash working beside his robot" />}>
        <p className="reveal">I'm a Full Stack Developer with hands-on experience building responsive, scalable web applications with React.js and Node.js. I specialize in modular, reusable UI and performance, and have handled frontend architecture and API integrations on real-world CRM systems.</p>
        <p className="reveal actions stats"><span><Icon name="briefcase" /><b>3+ Years</b>Experience</span><span><Icon name="layers" /><b>MERN</b>Stack</span><span><Icon name="rocket" /><b>CRM</b>Systems</span></p>
        <p className="reveal actions"><Link className="btn primary" to="/projects">Explore My Projects →</Link></p>
      </Section>

      <Roadmap />

      <section id="projects" className="scene panel work">
        <div className="inner">
          <div className="work-head">
            <div className="copy">
              <p className="badge reveal">My Work</p>
              <h1 className="reveal"><em>Projects</em></h1>
              <p className="reveal">Some of my recent work</p>
            </div>
            <p className="reveal filters">{["All", "CRM", "Websites", "Mobile"].map((c) => <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>{c}</button>)}</p>
          </div>
          <div className="cards">
            {projects.map(([name, type, cat, shot, url]) => (
              <article key={name} className="tile project" hidden={filter !== "All" && filter !== cat}>
                <img src={shot} alt={`${name} preview`} />
                <h3>{name}</h3>
                <p>{type}</p>
                {url ? <a href={url} target="_blank" rel="noreferrer">View Live →</a> : <small>Live link coming soon</small>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <Section id="services" badge="What I Offer" title="" accent="Services" sub="Turn Your Ideas Into Reality"
        art={<div className="side"><Art src={servicesArt} alt="Service tools on a floating island" /><div className="grid">{services.map(([i, n]) => <article className="tile reveal" key={n}><i><Icon name={i} size={30} /></i><h3>{n}</h3></article>)}</div></div>}>
        <p className="reveal">I provide modern development solutions from concept to deployment, with a focus on performance, scalability and great UX.</p>
        <p className="reveal actions"><Link className="btn primary" to="/contact">Get Started →</Link></p>
      </Section>

      <Section id="skills" badge="My Skills" title="" accent="Skills" sub="Technologies I Work With"
        art={<div className="side"><Art src={skillsArt} alt="Technology icons on a floating island" /><div className="grid five">{skills.map((s, i) => <span className="tile skill reveal" key={s}><b style={{ "--h": (i * 47) % 360 }}>{s.slice(0, 2)}</b>{s}</span>)}</div></div>}>
        <p className="reveal">A blend of modern technologies and tools to build exceptional web experiences.</p>
        <p className="reveal actions"><a className="btn primary" href="/Akash-Gaurav-Resume.pdf" download="Akash-Gaurav-Resume.pdf">Download Resume →</a></p>
      </Section>

      <Section id="contact" badge="Get In Touch" title="Contact" accent="Me" sub="Let's discuss your next project"
        art={<div className="side contact"><form className="tile reveal" onSubmit={send}>
          <input className="botcheck" type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" />
          <input name="name" placeholder="Your Name" aria-label="Your name" required />
          <input name="email" type="email" placeholder="Your Email" aria-label="Your email" required />
          <textarea name="message" rows="5" placeholder="Your Message" aria-label="Your message" required />
          <button className="btn primary" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Message →"}</button>
          {note && <p className="form-note" role="status">{note}</p>}
        </form><Art src={contactArt} alt="Robot holding an envelope" /></div>}>
        <ul className="info">
          <li className="reveal"><i><Icon name="phone" /></i><a href="tel:+916280484227">+91 6280484227</a></li>
          <li className="reveal"><i><Icon name="mail" /></i><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li className="reveal"><i><Icon name="pin" /></i><span>Himachal Pradesh, India</span></li>
        </ul>
        <Socials />
      </Section>
    </div>
  );
};

export default Home;
