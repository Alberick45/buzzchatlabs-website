import { useState } from "react";
import LABS from "./content.js";

const Out = ({ href, children, className }) => href ? <a className={className} href={href} target="_blank" rel="noopener">{children}</a> : null;

// cards lean towards the mouse
const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `perspective(800px) rotateY(${((e.clientX - b.left) / b.width - 0.5) * 8}deg) rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 8}deg)`;
  },
  onPointerLeave: (e) => { e.currentTarget.style.transform = ""; },
};

export function ProjectCard({ p }) {
  return (
    <article className="card reveal" {...tilt}>
      {p.shot ? <img className="shot" src={p.shot} alt={p.name + " screenshot"} loading="lazy" /> : <div className="shot art" aria-hidden="true">{p.icon}</div>}
      <h3>{p.name}</h3>
      <p className="meta">{p.by} · {p.event}</p>
      <p>{p.description}</p>
      <p>{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</p>
      <p className="actions"><Out className="btn small" href={p.try}>Try it</Out><Out href={p.video}>Watch</Out><Out href={p.code}>Code</Out></p>
    </article>
  );
}

export function Projects() {
  return (
    <>
      <section><h1>Projects</h1><p>Built by our members. Try them and share them.</p>
        <div className="grid">{LABS.projects.map((p) => <ProjectCard key={p.name} p={p} />)}</div></section>
      <section><h2>Starter projects</h2><p>Pick one, use any tool you like, and share your result.</p>
        <div className="grid">{LABS.starters.map((s) => (
          <article className="card reveal" key={s.name} {...tilt}><span className="tag">{s.level}</span><h3>{s.name}</h3><p className="meta">{s.tools}</p><p><strong>Done when:</strong> {s.done}</p></article>))}
        </div></section>
    </>
  );
}

export function Resources() {
  const [field, setField] = useState("All");
  const [q, setQ] = useState("");
  const fields = ["All", ...new Set(LABS.resources.map((r) => r.field))];
  const list = LABS.resources.filter((r) => (field === "All" || r.field === field) && `${r.title} ${r.description} ${r.field} ${r.type}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <section><h1>Links and videos</h1><p>Helpful things we have found, each with a short description. Free limits on tools change, so check before you start.</p>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="grep links and videos…" aria-label="Search links and videos" />
      <div>{fields.map((f) => <button className="chip" key={f} aria-pressed={f === field} onClick={() => setField(f)}>{f}</button>)}</div>
      <div className="grid">{list.map((r) => (
        <article className="card reveal" key={r.title}>
          {r.youtube && <iframe loading="lazy" src={"https://www.youtube-nocookie.com/embed/" + r.youtube} title={r.title} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
          <span className="tag">{r.type}</span><span className="tag">{r.field}</span>
          <h3>{r.title}</h3><p>{r.description}</p><p><Out href={r.url}>Open →</Out></p>
        </article>))}
      </div>
      {!list.length && <p>Nothing matches yet. Ask in the group and we will add it.</p>}
    </section>
  );
}

export function Results() {
  return (
    <section><h1>Results and the BuzzChat Cup</h1><p>Season 1 has started. Team 5 is the Christmas Champion. Standings will appear once the points are confirmed.</p>
      {LABS.events.map((e) => (
        <article className="card reveal wide" key={e.name}><h3>{e.name}</h3><p className="meta">{e.date}</p>
          {e.results.length ? (
            <div className="scroll"><table><thead><tr><th>Place</th><th>Team</th><th>Project</th></tr></thead>
              <tbody>{e.results.map((r) => <tr key={r.team}><td>{r.place}</td><td>{r.team}</td><td>{r.project}</td></tr>)}</tbody></table></div>
          ) : <p>{e.note}</p>}
        </article>))}
    </section>
  );
}

export function HowWeWork() {
  return (
    <>
      <section><h1>How we work</h1><p>It is not a class. You choose what you want to learn, the community helps with what it knows, and most of the learning is yours.</p></section>
      <section><h2>A Build Weekend</h2><div className="grid">
        {[["Friday", "The theme and rules are posted. Join your team or go solo, and pick an idea."], ["Saturday", "Build. Ask for help in your team topic."],
          ["Sunday, 4:00 PM", "Submit in the Build-Off Submissions topic."], ["After", "Judges score the entries and results are shared."]].map(([t, d]) => (
          <article className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></article>))}
      </div></section>
      <section className="reveal"><h2>What to submit</h2><ul>
        <li>Your team, project name and a one-line description</li><li>A link or file</li><li>A 1 to 2 minute video, or 3 photos, showing it works</li>
        <li>Who did what, and any AI tool you used</li><li>A short note on the problem it solves and who it helps</li></ul>
        <p>Any team member can submit. Each team's best 3 entries count for points. AI tools are welcome if you understand what you submit.</p></section>
      <section className="reveal"><h2>Judging</h2><p>At least two judges score each entry out of 100. Judges do not score a team they belong to or helped.</p>
        <div className="scroll"><table><tbody>{["Fit with the theme", "It works", "Creativity and usefulness", "Presentation"].map((c) => <tr key={c}><td>{c}</td><td>25</td></tr>)}</tbody></table></div></section>
      <section className="reveal"><h2>Community rules</h2><ul>
        <li>No one is a boss. We are all equal.</li><li>No question is too basic.</li><li>Take your time.</li><li>Share half-finished things.</li><li>Help the way you would want to be helped.</li></ul></section>
    </>
  );
}

export function Join() {
  return (
    <>
      <section><h1>Join BuzzChat Labs</h1><p>Anyone interested in tech is welcome, whether you study computer science or not.</p>
        <div className="grid">
          <article className="card reveal"><div className="glyph">01</div><h3>Join the group</h3><p><Out className="btn small" href={LABS.telegram}>Open Telegram</Out></p></article>
          <article className="card reveal"><div className="glyph">02</div><h3>Introduce yourself</h3><p>Say who you are, what you are curious about and what you hope to get.</p></article>
          <article className="card reveal"><div className="glyph">03</div><h3>Get a team</h3><p>No team yet? Ask in General and an organiser will place you.</p></article>
          <article className="card reveal"><div className="glyph">04</div><h3>Start small</h3><p>Pick a <a href="#/projects">starter project</a>, or help with design, testing or research.</p></article>
        </div></section>
      <section className="reveal"><h2>Pick your interest</h2><p>{["Web", "Mobile", "Games", "AI", "Data", "Robotics & IoT", "Electronics", "Cybersecurity", "Cloud", "Design", "3D", "Video", "Startups", "Programming basics"].map((t) => <span className="tag" key={t}>{t}</span>)}</p></section>
      <section className="reveal"><h2>Questions</h2>
        {[["I am a complete beginner. Can I join?", "Yes. Join, say what you want to learn, and ask for help."], ["Can I work alone?", "Yes. Solo entries are allowed."],
          ["Can I use AI?", "Yes, but you must understand and be able to explain your work."], ["What if I cannot finish?", "Share what you have. Unfinished work is welcome."]].map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>))}
      </section>
    </>
  );
}
