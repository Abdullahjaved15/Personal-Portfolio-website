import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  X,
  Search,
  Link2,
} from "lucide-react";
import { PROJECTS_DATA as projects, PERSONAL_INFO } from "./data/portfolioData";
import type { Project } from "./types/portfolio";
import { studies } from "./data/businessStudies";

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featuredRank! - b.featuredRank!);
const covers: Record<string, [string, string]> = {
  "dealership-management-system": ["business", "left top"],
  "clothing-shop-pos": ["business", "right top"],
  "mobile-shop-pos": ["business", "left bottom"],
  "fbr-integrated-pos": ["business", "right bottom"],
  "global-e-mart": ["app", "left top"],
  "javed-and-sons": ["app", "right top"],
  "q-health": ["app", "left bottom"],
  "crypt-analysis-tool": ["app", "right bottom"],
  "warranty-expiry-tracker": ["service", "left top"],
  "sports-arena-booking-system": ["service", "right top"],
  "water-supply-management": ["service", "left bottom"],
  "toy-store-pos": ["service", "right bottom"],
};
function isPrivate(p: Project) {
  return p.category === "Business Software" || p.id === "javed-and-sons";
}
const repos: Record<string, string> = {
  "q-health": "Queue-and-Appointment-Management",
  "global-e-mart": "GlobalMart-E-commerce",
  "warranty-expiry-tracker": "Expiry-Warranty-Tracker",
};
function Preview({ project }: { project: Project }) {
  const [sheet, backgroundPosition] = covers[project.id];
  return (
    <div className="cover-frame" aria-hidden="true">
      <div className="project-cover"
        style={{ backgroundImage: "url(/" + sheet + "-covers.png)", backgroundPosition }} />
    </div>
  );
}
function CaseStudy({ p }: { p: Project }) {
  const study = studies[p.id];
  const ref = useRef<HTMLDialogElement>(null);
  const [copy, set] = useState("Copy link");
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  function close() {
    history.replaceState(null, "", location.pathname + location.search);
    window.dispatchEvent(new Event("hashchange"));
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="case"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="case">
        <button className="close" onClick={close} aria-label="Close project">
          <X />
        </button>
        <div className="label">{p.category}</div>
        <h2 id="case">{p.title}</h2>
        <p>
          {p.metaInfo.role} · {p.techStack.join(" / ")}
        </p>
        <Preview project={p} />
        <h3>{study ? "Business need" : "Challenge"}</h3>
        <p>{study?.need ?? p.problemGoal}</p>
        <h3>What I built</h3>
        <p>{study?.solution ?? p.approach}</p>
        {study ? <>
          <ul className="modules" aria-label="Key modules">
            {study.modules.map(m => <li key={m}>{m}</li>)}
          </ul>
          <h3>Technical challenge</h3>
          <p>{study.design}</p>
          <div className="impact"><h3>Business impact</h3><p>{study.impact}</p></div>
        </> : <ul>
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>}
        <div className="buttons">
          {!isPrivate(p) && repos[p.id] && (
            <a
              className="btn outline"
              href={PERSONAL_INFO.github + "/" + repos[p.id]}
            >
              {p.id === "global-e-mart"
                ? "Related storefront on GitHub"
                : "GitHub"}{" "}
              <ArrowUpRight />
            </a>
          )}
          <button
            className="btn outline"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                set("Copied");
              } catch {
                set("Copy address from browser");
              }
            }}
          >
            <Link2 />
            {copy}
          </button>
        </div>
      </div>
    </dialog>
  );
}
export function Work({
  skill,
  query,
  search,
}: {
  skill: { name: string };
  query: string;
  search: (s: string) => void;
}) {
  const [hash, set] = useState(location.hash);
  const [category, filter] = useState("All");
  const [expanded, show] = useState(false);
  useEffect(() => {
    const change = () => set(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    if (hash === "#gallery") {
      filter("All");
      show(true);
    }
  }, [hash]);
  useEffect(() => {
    if (skill.name) {
      filter("All");
      show(true);
      search(skill.name);
    }
  }, [skill, search]);
  const p = projects.find((x) => hash === "#project/" + x.id);
  const results = projects.filter(
    (x) =>
      (category === "All" || category === x.category) &&
      [x.title, x.description, ...x.techStack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="projects">
      <div className="label">Portfolio</div>
      <div className="spread">
        <h2>Selected work</h2>
        <a
          href="#gallery"
          onClick={() => {
            show(true);
            filter("All");
            search("");
          }}
        >
          All projects <ArrowUpRight />
        </a>
      </div>
      <div className="grid">
        {featured.map((project) => (
          <a className="card" key={project.id} href={"#project/" + project.id}>
            <Preview project={project} />
            <div>
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
              <span className="study-link">View case study <ArrowUpRight /></span>
            </div>
          </a>
        ))}
      </div>
      <div id="gallery">
        <button
          className="reveal"
          aria-expanded={expanded}
          onClick={() => show(!expanded)}
        >
          {expanded ? "Close gallery" : "Browse all " + projects.length + " projects"}{" "}
          {expanded ? "−" : "+"}
        </button>
        {expanded && (
          <>
            <div className="gallery-controls">
            <label className="search">
              <Search />
              <input
                type="search"
                aria-label="Search projects"
                placeholder="Search projects or technologies"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <div className="tools filters" role="group" aria-label="Filter projects">
              {["All", ...new Set(projects.map((x) => x.category))].map((c) => (
                <button
                  key={c}
                  aria-pressed={category === c}
                  onClick={(e) => {
                    filter(c);
                    e.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"});
                  }}
                >
                  {c.replace(" Application","").replace("Business Software","Business").replace("Tool","Tools")}
                </button>
              ))}
            </div>
            </div>
            <div className="result-count" role="status">{results.length} of {projects.length} projects</div>
            <div className="project-gallery">
              {results.map((x) => (
                <a className="card" key={x.id} href={"#project/" + x.id}>
                  <Preview project={x} />
                  <div>
                    <ArrowUpRight />
                    <h3>{x.title}</h3>
                    <small>{x.techStack.slice(0, 4).join(" · ")}</small>
                  </div>
                </a>
              ))}
            </div>
            {!results.length && (
              <button
                className="reveal"
                onClick={() => {
                  search("");
                  filter("All");
                }}
              >
                No matches. Reset filters
              </button>
            )}
          </>
        )}
      </div>
      {p && <CaseStudy p={p} />}
    </section>
  );
}



