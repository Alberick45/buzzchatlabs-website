import { useEffect, useState } from "react";
import LABS from "./content.js";

const API = (LABS.tipsApi || import.meta.env.VITE_TIPS_API || "").replace(/\/$/, "");
const KEY = "buzzchat-tips";
const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

// Shows the last tips seen straight away, then fetches: the bot can take a minute to wake.
function useTips() {
  const [state, setState] = useState(() => ({ tips: saved(), loading: Boolean(API) }));
  useEffect(() => {
    if (!API) return;
    let live = true;
    fetch(API + "/api/tips")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(({ tips }) => {
        if (!live) return;
        setState({ tips, loading: false });
        try { localStorage.setItem(KEY, JSON.stringify(tips)); } catch { /* private window */ }
      })
      .catch(() => live && setState((s) => ({ ...s, loading: false })));
    return () => { live = false; };
  }, []);
  return state;
}

const TipCard = ({ t }) => (
  <article className="card reveal">
    <img className="tip-card" src={API + t.image} alt={`${t.opener}. ${t.body}`} width="1080" height="1350" loading="lazy" />
    <p><span className="tag">{t.level}</span><span className="tag">{t.course}</span></p>
    <p className="meta">{new Date(t.postedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}</p>
    {t.link && <p><a className="btn small" href={t.link} target="_blank" rel="noopener">Open the link</a></p>}
  </article>
);

export function LatestTips() {
  const { tips } = useTips();
  if (!API || !tips.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  const todays = tips.filter((t) => String(t.postedAt).startsWith(today));
  return (
    <section><h2>{todays.length ? "Today's tips" : "Latest tips"}</h2>
      <div className="grid">{(todays.length ? todays : tips).slice(0, 2).map((t) => <TipCard key={t.id} t={t} />)}</div>
      <p><a href="#/tips">All tips →</a></p>
    </section>
  );
}

export function Tips() {
  const { tips, loading } = useTips();
  return (
    <section><h1>Daily tips</h1><p>Two short tips a day, for beginners and everyone else.</p>
      {tips.length ? <div className="grid">{tips.map((t) => <TipCard key={t.id} t={t} />)}</div>
        : <p>{loading ? "Fetching tips…" : "No tips here yet. Check back soon."}</p>}
    </section>
  );
}
