import { lazy, Suspense, useEffect, useState } from "react";
import LABS from "./content.js";
import Bee, { releaseBee } from "./Bee.jsx";
import Terminal from "./Terminal.jsx";
import { HowWeWork, Join, Projects, Resources, Results, ProjectCard } from "./pages.jsx";

import { LatestTips, Tips } from "./Tips.jsx";

const Hive = lazy(() => import("./Hive.jsx"));
const PAGES = [["", "home"], ["how", "how we work"], ["projects", "projects"], ["tips", "tips"],["resources", "links & videos"], ["results", "results"], ["join", "join"]];
const route = () => location.hash.replace("#/", "");

function Countdown() {
  const n = LABS.nextBuildWeekend;
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  if (now > Date.parse(n.end)) return <p>The next date will be announced in our Telegram group.</p>;
  const left = Math.max(0, Date.parse(n.start) - now) / 1000;
  const parts = [["days", left / 86400], ["hours", (left / 3600) % 24], ["mins", (left / 60) % 60], ["secs", left % 60]];
  return (
    <>
      <p>{n.label}{left === 0 && " · happening now"}</p>
      {left > 0 && <div className="clock">{parts.map(([name, v]) => <div key={name}><strong>{String(Math.floor(v)).padStart(2, "0")}</strong><span>{name}</span></div>)}</div>}
    </>
  );
}

function Home() {
  const words = ["web", "games", "AI", "robots", "apps", "designs"];
  const [w, setW] = useState(0);
  useEffect(() => { const id = setInterval(() => setW((x) => (x + 1) % words.length), 1800); return () => clearInterval(id); }, []);
  return (
    <>
      <div className="hero">
        <Suspense fallback={null}><Hive /></Suspense>
        <div className="hero-in">
          <div>
            <p className="kicker">// BuzzChat Labs community</p>
            <h1>We build<br /><em key={w}>{words[w]}</em><br />together.</h1>
            <p>Programmers and first-timers, side by side. Bring your curiosity; you do not need to know how to code to start.</p>
            <p className="actions"><a className="btn" href="#/join">Join the hive</a><a className="btn ghost" href="#/projects">See what we built</a></p>
          </div>
          <Terminal />
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div>{[0, 1].map((k) => <span key={k}>{"{ React }  Python()  <Three.js/>  ESP32  git push  Figma  AI agents  Raspberry Pi  Flutter  SQL  Blender  ".repeat(2)}</span>)}</div>
      </div>

      <section className="reveal"><div className="banner"><h2>Next Build Weekend</h2><Countdown /></div></section>

      <LatestTips />

      <section><h2 className="reveal">What we do</h2><div className="grid">
        {[["</>", "Build in teams", "Pick something you are curious about and work on it with your team."],
          ["48h", "Build Weekends", "Last weekend of each month, Friday to Sunday, with a seasonal theme."],
          [">_", "Show and tell", "Share your work, finished or not, and get help to make it better."]].map(([i, t, d]) => (
          <article className="card reveal" key={t}><div className="glyph">{i}</div><h3>{t}</h3><p>{d}</p></article>))}
      </div></section>

      <section><h2 className="reveal">Try our projects</h2>
        <div className="grid">{LABS.projects.slice(0, 3).map((p) => <ProjectCard key={p.name} p={p} />)}</div>
        <p><a href="#/projects">All projects and starter ideas →</a></p>
      </section>

      <section><h2 className="reveal">git log --our-story</h2>
        <ol className="log">
          {[["a1f9c2", "HEAD", "Build Weekends go monthly. Next: January 2027"], ["7be041", "25–27 Dec", "Christmas Build Weekend: JingleBox and Santa's Ride"],
            ["3d8a55", "19 Dec", "First competition: Christmas Wish Bridge wins"], ["0c41ee", "init", "Five teams, one hive"]].map(([h, tag, m]) => (
            <li className="reveal" key={h}><code>{h}</code> <span className="tag">{tag}</span> {m}</li>))}
        </ol>
      </section>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState(route);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const change = () => { setPage(route()); setOpen(false); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  // fade sections in as they scroll into view (including cards added by filtering)
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }));
    const watch = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    watch();
    const changes = new MutationObserver(watch);
    changes.observe(document.querySelector("main"), { childList: true, subtree: true });
    return () => { io.disconnect(); changes.disconnect(); };
  }, []);

  const Page = { how: HowWeWork, projects: Projects, resources: Resources, results: Results, join: Join, tips: Tips }[page] || Home;

  return (
    <>
      <header>
        <a className="brand" href="#/" onClick={releaseBee}><img src="/assets/logo.png" alt="" />BuzzChat<b>Labs</b></a>
        <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>menu</button>
        <nav className={open ? "open" : ""}>
          {PAGES.map(([id, name]) => <a key={id} href={"#/" + id} aria-current={page === id ? "page" : undefined}>{name}</a>)}
        </nav>
      </header>
      <main><div className="page" key={page}><Page /></div></main>
      <footer>
        <p><strong>BuzzChat Labs</strong> · Build. Code. Connect.</p>
        <p><a href={LABS.telegram} target="_blank" rel="noopener">Join us on Telegram</a> · <a href="/christmas/index.html">Christmas 2026 memories</a></p>
      </footer>
      <Bee />
    </>
  );
}
