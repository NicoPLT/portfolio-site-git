import { useState } from "react";
import { useEffect, useRef } from "react";
import { Fan } from "./Football";
export const email = "poletto.nico@gmail.com";
const links = {
  Home: "#home",
  About: "#about",
  Service: "#service",
  Portfolio: "#work",
  Contact: "#contact",
};
function Navigation() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(theme === "dark");
    try {
      localStorage.setItem("np-theme", theme);
    } catch {
      // The switch still works when browser storage is restricted.
    }
  }
  const [copy, setCopy] = useState("Copy"),
    [open, menu] = useState(false);
  async function save() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("Copied!");
    } catch {
      setCopy("Select email");
    }
    setTimeout(() => setCopy("Copy"), 1800);
  }
  return (
    <header className="absolute flex justify-between items-center">
      <button
        type="button"
        className="pill brand"
        aria-label="Dark mode"
        aria-pressed={dark}
        title={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
      >
        <img src="/assets/logo-np.png" alt="" width="1504" height="1186" />
      </button>
      <button
        className="pill menu"
        aria-expanded={open}
        onClick={() => menu(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav className={"pill " + (open ? "open" : "")}>
        {Object.entries(links).map(([k, v]) => (
          <a key={k} href={v} onClick={() => menu(false)}>
            {k}
          </a>
        ))}
      </nav>
      <div className="pill mail">
        {email}
        <button aria-live="polite" onClick={save}>
          {copy}
        </button>
      </div>
    </header>
  );
}
const greetings = [
  ["Hi, I’m Nicolò", ""],
  ["Yes, I can center a div.", "both axes"],
  ["Pixel-perfect. Mostly.", "±1px"],
  ["The hat stays on.", "non-negotiable"],
  ["Ship it.", "then iterate"],
  ["I have opinions on kerning.", ""],
  ["Figma: 47 tabs open.", "send help"],
  ["OK, you can stop 😅", ""],
  ["Fine. Let’s talk →", "click to copy my email"],
  ["Email copied ✓", email],
];

function Greeting() {
  const [index, setIndex] = useState(0);
  const [fast, setFast] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [copy, setCopy] = useState("");
  const waveTimer = useRef(0);
  const noteTimer = useRef(0);
  const [label, note] = greetings[index];
  const isEmail = note === email;

  useEffect(() => () => {
    clearTimeout(waveTimer.current);
    clearTimeout(noteTimer.current);
  }, []);

  async function greet(event: React.MouseEvent<HTMLButtonElement>) {
    const next = (index + 1) % greetings.length;
    setIndex(next);
    setFast(true);
    setShowNote(true);
    clearTimeout(waveTimer.current);
    clearTimeout(noteTimer.current);
    waveTimer.current = window.setTimeout(() => setFast(false), 1400);
    noteTimer.current = window.setTimeout(() => setShowNote(false), 2600);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      event.currentTarget.animate(
        [{scale: "1"}, {scale: ".9", offset: .25}, {scale: "1.08", offset: .6}, {scale: "1"}],
        {duration: 480, easing: "ease-out"},
      );
    }
    if (greetings[next][1] === email) {
      setCopy("Copying…");
      try {
        await navigator.clipboard.writeText(email);
        setCopy("");
      } catch {
        setCopy("Copy unavailable");
      }
    }
  }

  return (
    <button type="button" className="pill hello" data-fast={fast} data-active={index !== 0}
      data-copied={isEmail && !copy} onClick={greet} aria-live="polite">
      <span className="greeting-text" key={index}>{isEmail && copy ? copy : label}</span>
      <img alt="" src="/assets/hand-wave-blue.webp" />
      {note && showNote && <span key={note} className="greeting-note">{note}</span>}
    </button>
  );
}

function Symbols() {
  return (
    <div aria-hidden className="symbols">
      {[
        "HTML + CSS",
        "git push",
        "SELECT *",
        "p < 0.05",
        "+12%",
        "200 OK",
        "SEO",
        "avg()",
        "WordPress",
        "{ }",
        "</>",
        "Σ",
        "Aa",
        "p95",
        "#1f3dff",
        "⌘K",
        "○",
        "*",
      ].map((s, i) => (
        <span
          key={s}
          style={{
            left:
              [
                2, 24, 86, 86, 79, 86, 74, 28, 58, 76, 6, 94, 55, 20, 92, 16,
                35, 3,
              ][i] + "%",
            top:
              [
                49, 64, 69, 74, 52, 41, 86, 88, 97, 93, 38, 51, 91, 85, 59, 81,
                84, 56,
              ][i] + "%",
            fontSize: 0.85 + ((i * 7) % 5) * 0.18 + "cqw",
            rotate: ((i * 13) % 21) - 8 + "deg",
            filter: "blur(" + [2, 0, 0.8, 1, 0, 1][i % 6] + "px)",
            opacity: i === 4 ? 0.4 : 0.18,
            animationDelay: -i * 0.6 + "s",
          }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}
export function Hero() {
  return (
    <section id="home" className="track">
      <div className="pin hero text-center">
        <Navigation />
        <Symbols />
        <div className="intro">
          <h1>
            <em>Welcome</em>
            <br />
            I'm <strong>Nicolò</strong> Poletto
          </h1>
          <p>Omnichannel Communication Specialist &amp; Web Designer</p>
        </div>
        <h2 className="next">
          Nicolò Poletto,
          <br />
          <em><Fan /></em>
        </h2>
        <div className="portrait">
          <img
            className="face"
            src="/assets/nicolo-halftone.webp"
            alt="Nicolò Poletto"
            width="1024"
            height="1536"
          />
          <div className="hat">
            <img src="/assets/beanie-black.webp" alt="" />
          </div>
          <div className="specs">
            <img src="/assets/glasses-blue.webp" alt="" />
          </div>
          <div className="ink">
            Nicolò Poletto,<br />
            <Fan />
            <img src="/assets/handwritten-arrow.svg" alt="" />
          </div>
          <Greeting />
        </div>
        <div className="cursor" />
      </div>
    </section>
  );
}
export function Quote() {
  return (
    <section className="track" id="manifesto">
      <div className="pin manifesto flex flex-col items-center justify-center">
        <h2>
          <span>
            “The <b>future</b> belongs
          </span>
          <span>
            to those who <b>believe</b>
          </span>
          <span>
            in the <b>beauty</b>
          </span>
          <span>
            of their <b>dreams</b>”
          </span>
        </h2>
      </div>
    </section>
  );
}
