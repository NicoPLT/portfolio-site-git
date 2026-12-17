import { useLayoutEffect, useRef, useState } from "react";
import { MatchBall } from "./Football";

const phases = [
  {
    name: "Design",
    title: "Give the match a look.",
    tools: ["Graphic design", "Web design"],
    text: "I choose the colours and type, then lay out the page so fans can spot the kick-off time and find tickets at a glance.",
    actions: ["Home kit", "Away kit"],
  },
  {
    name: "Build",
    title: "Make it fit every screen.",
    tools: ["HTML + CSS"],
    text: "I structure the match details in HTML and use CSS Grid to move the ticket button below the artwork on small screens.",
    actions: ["Desktop", "Mobile"],
  },
  {
    name: "Publish",
    title: "Get the next fixture online.",
    tools: ["WordPress", "Elementor"],
    text: "I build a reusable match page in Elementor. The club can change the opponent and date in WordPress without touching the layout.",
    actions: ["This match", "Next match"],
  },
  {
    name: "Search",
    title: "Help fans find tickets.",
    tools: ["SEO", "GEO", "ADV"],
    text: "I write search titles, give AI search engines clear answers about the fixture and target ads to local fans looking for tickets.",
    actions: ["SEO", "GEO", "ADV"],
  },
  {
    name: "Marketing",
    title: "Fill the stands.",
    tools: ["Email marketing"],
    text: "I email subscribers when tickets go on sale, then send a matchday reminder to fans who haven’t booked yet.",
    actions: ["Ticket launch", "Reminder"],
  },
  {
    name: "Social",
    title: "Keep fans in the loop.",
    tools: ["Social media strategy"],
    text: "I plan the announcement, a matchday reminder and a final score post. Each one gives fans a different reason to follow the club.",
    actions: ["Launch", "Kick-off", "Result"],
  },
];

function ObjectIcon({ index }: { index: number }) {
  return (
    <i
      aria-hidden
      className="skill-object"
      style={{
        backgroundPosition:
          (index % 3) * 50 + "% " + (index > 2 ? 100 : 0) + "%",
      }}
    />
  );
}

function Poster({
  variant = 0,
  next = false,
}: {
  variant?: number;
  next?: boolean;
}) {
  return (
    <div className="match-poster" data-variant={variant}>
      <small>MONZA FC　/　{next ? "26 OCT" : "12 OCT"}</small>
      <strong>
        {["MATCH", "KICK", "FULL"][variant]}
        <br />
        {["DAY", "OFF", "TIME"][variant]}
      </strong>
      <MatchBall />
      <b>
        {next ? "Monza vs Como" : "Monza vs Milan"}　·　
        {variant === 2 ? "2 – 1" : "18:00"}
      </b>
    </div>
  );
}

function Preview({ step, choice }: { step: number; choice: number }) {
  switch (step) {
    case 0:
      return (
        <div className="artboard">
          <Poster variant={0} />
          <div className="swatch-strip">
            <b>Aa</b>
            <i />
            <i />
            <i />
          </div>
        </div>
      );
    case 1:
      return (
        <div className="viewport-demo">
          <div className="device">
            <Poster />
            <div>
              <b>Monza vs Milan</b>
              <br />
              12 Oct · 18:00
              <br />
              <strong>Get tickets ↗</strong>
            </div>
          </div>
          <code>grid-template-columns: {choice ? "1fr" : "1fr 1fr"};</code>
        </div>
      );
    case 2:
      return (
        <div className="cms-demo">
          <div>
            <b>Fixture editor</b>
            <small>Opponent</small>
            <span>{choice ? "Como" : "Milan"}</span>
            <small>Match date</small>
            <span>{choice ? "26" : "12"} October</span>
            <strong>✓ Published</strong>
          </div>
          <Poster next={!!choice} />
        </div>
      );
    case 3:
      return (
        <div className="results-demo">
          <div>
            ⚲　
            {
              [
                "Monza football tickets",
                "When is Monza playing?",
                "football near Monza",
              ][choice]
            }
          </div>
          <article>
            <small>
              {
                [
                  "monzafc.example / tickets",
                  "✦ AI answer",
                  "Sponsored · Monza FC",
                ][choice]
              }
            </small>
            <b>
              {
                [
                  "Monza vs Milan | Tickets",
                  "Sunday, 12 October at 18:00",
                  "See Monza play at home",
                ][choice]
              }
            </b>
            {
              [
                "Find seats for the 12 October match in Monza. Kick-off at 18:00.",
                "Monza host Milan at home. Tickets are available on the club website.",
                "Book your seats for Monza vs Milan this Sunday.",
              ][choice]
            }
          </article>
        </div>
      );
    case 4:
      return (
        <article className="email-demo" aria-live="polite">
          <small>✉　Monza FC · {choice ? "12 Oct" : "6 Oct"}</small>
          <b>{choice ? "Tonight at 18:00 — Monza vs Milan" : "Monza vs Milan tickets are on sale!"}</b>
          <div>
            <strong>Monza vs Milan</strong>
            12 October · 18:00
          </div>
          <p>
            {choice
              ? "Still looking for a seat? Join us for kick-off tonight."
              : "Milan are coming to Monza. Bring a friend and cheer us on at home."}
          </p>
          <span>{choice ? "See available seats" : "Get tickets"} ↗</span>
        </article>
      );
    default:
      return (
        <div className="social-demo">
          <article>
            <b>●　monzafc</b>
            <Poster variant={choice} />
            <span>♡　◯　↗</span>
          </article>
          <div>
            {["Mon · 09:00", "Sun · 16:00", "Sun · 20:00"].map((day, i) => (
              <div key={day} data-now={i === choice}>
                <small>{day}</small>
                {["Tickets on sale", "Two hours to go", "Full time"][i]}
              </div>
            ))}
          </div>
        </div>
      );
  }
}

function Workspace({ step }: { step: number }) {
  const phase = phases[step];
  const [choice, choose] = useState(0);
  return (
    <div className="skill-body">
      <div className="skill-preview" data-step={step} data-choice={choice}>
        <Preview step={step} choice={choice} />
      </div>
      <div className="skill-detail">
        <ObjectIcon index={step} />
        <div className="skill-tools">
          {phase.tools.map((tool) => (
            <b key={tool}>{tool}</b>
          ))}
        </div>
        <h3>{phase.title}</h3>
        <p>{phase.text}</p>
        <div
          className="skill-options"
          role="group"
          aria-label="Preview options"
        >
          {phase.actions.map((action, i) => (
            <button
              key={action}
              aria-pressed={choice === i}
              onClick={() => choose(i)}
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const [step, select] = useState(0);
  const section = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = section.current!;
    const change = (e: Event) => select((e as CustomEvent<number>).detail);
    el.addEventListener("skillchange", change);
    return () => el.removeEventListener("skillchange", change);
  }, []);
  return (
    <section id="skills" ref={section} aria-labelledby="skills-heading">
      <div className="skills-pin">
        <div className="skill-stage">
          <div className="skill-heading">
            <h2 className="skills-title" id="skills-heading">
              My <em>Skills</em>
            </h2>
            <p>Here’s how I’d promote a <strong>fictional football match</strong>, from the first sketch to the final score.</p>
          </div>
          <div className="skill-tabs" role="group" aria-label="Project stages">
            {phases.map(({ name }, i) => (
              <button
                className="pill"
                data-index={i}
                key={name}
                onClick={() => select(i)}
                aria-pressed={step === i}
              >
                <ObjectIcon index={i} />
                {name}
              </button>
            ))}
          </div>
          <div className="skill-window">
            <div className="skill-toolbar">
              <i />
              <i />
              <i />
              <span>Matchday · Hypothetical project</span>
              <b>0{step + 1} / 0{phases.length}</b>
            </div>
            <Workspace key={step} step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}
