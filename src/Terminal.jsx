import { useEffect, useRef, useState } from "react";
import LABS from "./content.js";
import { releaseBee } from "./Bee.jsx";

const go = (page) => { location.hash = "/" + page; return `opening ${page}…`; };
const COMMANDS = {
  help: () => "about · projects · next · learn · join · bee · clear",
  about: () => "We learn by building real things together. Beginners welcome.",
  projects: () => LABS.projects.map((p) => "→ " + p.name).join("\n") + "\n(type: open projects)",
  next: () => "Build Weekend: " + LABS.nextBuildWeekend.label,
  learn: () => go("resources"),
  join: () => go("join"),
  "open projects": () => go("projects"),
  bee: () => { releaseBee(); return "bzzzz 🐝"; },
  "sudo join": () => go("join"),
};

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [text, setText] = useState("");
  const [typed, setTyped] = useState("");
  const screen = useRef(null);
  const intro = "npx join-buzzchat-labs";

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setTyped(intro.slice(0, ++i));
      if (i === intro.length) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { screen.current.scrollTop = screen.current.scrollHeight; }, [lines]);

  function run(e) {
    e.preventDefault();
    const cmd = text.trim().toLowerCase();
    setText("");
    if (cmd === "clear") return setLines([]);
    if (cmd) setLines((l) => [...l, "$ " + cmd, COMMANDS[cmd] ? COMMANDS[cmd]() : `command not found: ${cmd}. Try help`]);
  }

  return (
    <div className="terminal">
      <div className="bar"><i /><i /><i /><span>labs@buzzchat: ~</span></div>
      <div className="screen" ref={screen} aria-live="polite">
        <p>$ {typed}<b className="caret" /></p>
        <p className="ok">✔ no experience needed</p>
        <p className="dim">type "help" and press enter</p>
        {lines.map((l, i) => <p key={i}>{l}</p>)}
        <form onSubmit={run}>
          <span>$</span>
          <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Terminal command" autoComplete="off" autoCapitalize="off" spellCheck="false" />
        </form>
      </div>
    </div>
  );
}
