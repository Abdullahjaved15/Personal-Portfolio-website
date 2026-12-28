import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  BriefcaseBusiness,
  CalendarDays,
  Layers,
  GraduationCap,
  CodeXml,
  Smartphone,
  PanelsTopLeft,
  Database,
  ArrowUp,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  SiReact,
  SiFlutter,
  SiNodedotjs,
  SiPostgresql,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiDart,
  SiFirebase,
  SiPython,
  SiTailwindcss,
  SiExpress,
  SiSqlite,
  SiGit,
} from "react-icons/si";
import {
  PERSONAL_INFO as me,
  EXPERIENCES_DATA as jobs,
  PROJECTS_DATA as projects,
} from "./data/portfolioData";
import { Work } from "./Work";
import { Contact, Activity } from "./Connect";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";

const nav = ["Home", "Projects", "Freelancing", "About", "Experience", "Skills", "Services"];
const technologies = [
  ["React", SiReact, "#43dbff"],
  ["Flutter", SiFlutter, "#45bcff"],
  ["Node.js", SiNodedotjs, "#82cf57"],
  ["PostgreSQL", SiPostgresql, "#67aee6"],
  ["JavaScript", SiJavascript, "#eacc30"],
  ["MongoDB", SiMongodb, "#39ba76"],
  ["Dart", SiDart, "#36aeeb"],
  ["Firebase", SiFirebase, "#fb9135"],
  ["Python", SiPython, "#559edf"],
  ["Tailwind", SiTailwindcss, "#18c9dd"],
  ["Express", SiExpress, "currentColor"],
  ["SQLite", SiSqlite, "#559edf"],
  ["Git", SiGit, "#ed6848"],
  ["TypeScript", SiTypescript, "#448aee"],
] as const;
const stats = [
  [BriefcaseBusiness, 8, "Freelance projects"],
  [CalendarDays, 6, "Months for all 8"],
  [CodeXml, jobs.length, "Internships"],
  [Layers, projects.length, "Portfolio projects"],
] as const;
const services = [
  [
    PanelsTopLeft,
    "Web development",
    "Storefronts, booking tools and dashboards built with React and Node.js.",
  ],
  [
    Smartphone,
    "Mobile apps",
    "Flutter apps with live updates, authentication and offline storage.",
  ],
  [
    Database,
    "Business software",
    "Custom ERP, point-of-sale, inventory and FBR integrations for local businesses.",
  ],
] as const;
function Header() {
  const progress = useRef<HTMLDivElement>(null);
  const [menu, toggle] = useState(false);
  const [light, theme] = useState(() => localStorage.theme === "light");
  const [active, set] = useState("Home");
  useEffect(() => {
    // React mounts the section targets after the browser first reads the URL.
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.theme = light ? "light" : "dark";
  }, [light]);
  useEffect(() => {
    function scroll() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = Math.max(0, Math.min(1, window.scrollY / Math.max(range, 1)));
      if (progress.current) progress.current.style.transform = "scaleX(" + ratio + ")";
      set(
        [...nav, "Contact"]
          .reverse()
          .find(
            (n) =>
              document.getElementById(n.toLowerCase())!.getBoundingClientRect()
                .top <= 135,
          ) || "Home",
      );
    }
    scroll();
    const resize = new ResizeObserver(scroll);
    resize.observe(document.body);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="reading-progress" ref={progress} aria-hidden="true" />
      <div className="wrap bar">
        <a className="brand" href="#home" onClick={() => toggle(false)}>
          <img src="/favicon.svg" width="43" alt="" />
          Abdullah Javed<span>.</span>
        </a>
        <nav className={menu ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              onClick={() => toggle(false)}
              href={"#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="theme"
            aria-label={"Use " + (light ? "dark" : "light") + " theme"}
            onClick={() => theme(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a
            className="btn small"
            href="#contact"
            onClick={() => toggle(false)}
          >
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-label="Navigation"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero() {
  return (
    <div className="intro" id="home">
      <div className="wrap hero">
        <div>
          <span className="status">
            <i />
            Available for work
          </span>
          <h1>
            <small>Hi, I’m</small>Abdullah <span>Javed</span>
          </h1>
          <h2>Full-Stack Software Developer</h2>
          <p>
            I build ERP and POS systems, web apps and Flutter mobile
            apps. I’ve delivered{" "}
            <a className="journey-link" href="#freelancing">8 freelance projects in 6 months</a>{" "}
            for local businesses.
          </p>
          <div className="buttons">
            <a className="btn" href="#projects">
              View projects <ArrowRight />
            </a>
            <a className="btn outline" href="/Abdullah-Javed-CV.pdf" download>
              <Download /> Download CV
            </a>
          </div>
          <div className="social">
            <a href={me.github} aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={me.linkedin} aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href={"mailto:" + me.email} aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
        <div
          className="art"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--tilt",
              ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg",
            );
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
        >
          <div className="orbit" />
          <div className="photo">
            <img
              src="/abdullah.jpg"
              fetchPriority="high"
              alt="Abdullah Javed"
            />
          </div>
          {technologies.slice(0, 4).map(([n, Icon, c], i) => (
            <div key={n} className={"float f" + i} title={n}>
              <Icon color={c} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Freelancing() {
  const panel = useRef<HTMLDivElement>(null);
  const [fraction, setFraction] = useState(1);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !panel.current) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const t = motion.matches ? 1 : Math.min(1, (now - start) / 900);
        setFraction(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    observer.observe(panel.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section id="freelancing">
      <div className="label">Freelancing</div>
      <h2>Software for local businesses</h2>
      <div className="stats" ref={panel}>
        {stats.map(([Icon, value, label]) => (
          <div key={label}>
            <Icon />
            <div>
              <b><span aria-hidden="true">{Math.round(value * fraction)}</span>
                <span className="sr-only">{value}</span></b>
              {label}
            </div>
          </div>
        ))}
      </div>
      <div className="process">
        <div><span>01</span><h3>Understand the work</h3>
          <p>I talk directly with business owners about how they record sales, track stock and serve customers.</p></div>
        <div><span>02</span><h3>Connect the records</h3>
          <p>For a dealership, that means connecting vehicles to buyers. For a retailer, it means tying checkout to inventory.</p></div>
        <div><span>03</span><h3>Deliver the system</h3>
          <p>I build the screens, APIs and database around those tasks, including FBR integration where needed.</p>
          <a href="#contact">Discuss your workflow <ArrowUpRight /></a></div>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <section id="about">
        <div className="label">About me</div>
        <h2>From campus to client work</h2>
        <div className="bio">
          <article>
            <p>
              My journey began as a Computer Science student with a passion for
              solving real-world business problems through technology. Alongside
              my studies, I started working as a freelance software developer,
              independently connecting with local businesses and transforming
              their requirements into practical digital solutions.
            </p>
            <p>
              Within six months, I successfully delivered{" "}
              <strong>eight projects</strong>, including custom ERP, POS,
              dealership management, and FBR-integrated systems. Today, I
              continue to expand my expertise in full-stack development, mobile
              applications, and AI integration, with a commitment to building
              reliable, scalable, and impactful software solutions.
            </p>
          </article>
          <aside>
            <article>
              <GraduationCap />
              <h3>BS Computer Science</h3>
              {me.university}
              <p>
                {me.timeline} · CGPA {me.cgpa}
              </p>
            </article>
            <article>
              <CodeXml />
              <h3>Currently exploring</h3>AI integration in business
              applications
            </article>
          </aside>
        </div>
      </section>
      <section id="experience">
        <div className="label">Career timeline</div>
        <h2>Experience</h2>
        <div className="timeline">
          {[...jobs].reverse().map((j, i) => (
            <details key={j.id} open={i === 0}>
              <summary>
                <time>{j.period}</time>
                <div>
                  <h3>{j.role}</h3>
                  {j.company} · {j.location}
                </div>
              </summary>
              <ul>
                {j.bullets.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {i === 3 && (
                <a href="#project/global-e-mart">View Global E-Mart →</a>
              )}
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
function Services() {
  return (
    <>
      <section id="services">
        <div className="label">Work with me</div>
        <h2>Services</h2>
        <div className="three">
          {services.map(([Icon, title, body]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{body}</p>
              <a href="#contact">
                Discuss a project <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section>
        <div className="label">Developer notes</div>
        <h2>From the projects</h2>
        <details>
          <summary>How a live queue works in Q-Health</summary>
          <p>
            A patient needs one answer when a doctor calls the next person. How
            far am I from the front? In Q-Health the patient view listens for
            queue changes in Firestore. Flutter can redraw the position as those
            updates arrive. Doctors see the consultation queue, while
            administrators manage it.
          </p>
          <a href="#project/q-health">Explore Q-Health →</a>
        </details>
        <details>
          <summary>Why store warranty dates on the device?</summary>
          <p>
            A receipt is often most useful at a shop counter, where a connection
            can be unreliable. Storing each purchase and expiry date in SQLite
            lets the app list upcoming expiries without a network request. The
            trade-off is that local storage alone cannot sync a record to a
            second phone.
          </p>
          <a href="#project/warranty-expiry-tracker">Explore the tracker →</a>
        </details>
      </section>
    </>
  );
}
export default function App() {
  const [query, search] = useState("");
  const [skill, pick] = useState({ name: "" });
  return (
    <>
      <a href="#home" className="skip">
        Skip navigation
      </a>
      <Header />
      <main>
        <Hero />
        <div className="wrap">
          <Work skill={skill} query={query} search={search} />
          <Freelancing />
          <About />
          <section id="skills">
            <div className="label">Technical skills</div>
            <h2>My toolkit</h2>
            {Object.entries({
              Frontend: [0, 4, 9, 13],
              "Backend & data": [2, 3, 5, 10, 11],
              Mobile: [1, 6, 7],
              "Languages & tools": [8, 12],
            }).map(([group, ids]) => (
              <div key={group} className="skillgroup">
                <h3>{group}</h3>
                <div className="tools">
                  {ids
                    .map((id) => technologies[id])
                    .map(([name, Icon, color]) =>
                      projects.some((p) =>
                        p.techStack.join().includes(name),
                      ) ? (
                        <a
                          href="#gallery"
                          key={name}
                          onClick={() => pick({ name })}
                        >
                          <Icon color={color} />
                          {name}
                          <ArrowUpRight />
                        </a>
                      ) : (
                        <span key={name}>
                          <Icon color={color} />
                          {name}
                        </span>
                      ),
                    )}
                </div>
              </div>
            ))}
            <p>
              Additional skills · C++, Java, HTML, CSS, REST APIs, GitHub, VS
              Code and Android Studio
            </p>
            <Activity />
          </section>
          <Services />
          <Contact />
        </div>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Abdullah Javed{" "}
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
