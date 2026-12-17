import { email } from "./Hero";
import { useRef } from "react";
import Skills from "./Skills";
const education = [
  [
    "2021–2023",
    "ITS Omnichannel Communication Specialist",
    "Fondazione ITS Angelo Rizzoli",
    "Omnichannel Communication Specialist - Associate. Degree - ITS Angelo Rizzoli",
  ],
  [
    "2016–2021",
    "Istituto Tecnico Informatica",
    "Salesiani Sesto San Giovanni",
    'High school diploma - I.T. and Telecommunications Secondary school "E.Breda", Salesiani Sesto San Giovanni.',
  ],
];
const experience = [
  [
    "2025–Current",
    "Technical Consultant Web Designer",
    "Brevetti Stendalto",
    "Digital marketing consultant and web designer at Brevetti Stendalto, working on the company's web presence and digital tools.",
  ],
  [
    "2023–2025",
    "Omnichannel Communication Specialist",
    "MLC Consulting",
    "Omnichannel communication specialist at MLC Consulting, a company that deals with marketing, digital publishing, events and training for companies in the supply chain world.",
  ],
];
const services = [
  [
    "Graphic Design",
    "I take care of all the coordinated graphics and digital brand identity part.",
  ],
  [
    "Web Development",
    "I develop websites by designing the aesthetics and all its functionality from scratch.",
  ],
  [
    "Social Media Strategy",
    "I am responsible for managing and creating content for your social media presence.",
  ],
  ["SEO/GEO/ADV", "Improve your online ranking through SEO/GEO techniques."],
];
function Resume({ title, entries }: { title: string; entries: string[][] }) {
  return (
    <section className="resume">
      <h2>{title}</h2>
      {entries.map(([dates, role, company, body]) => (
        <article key={dates}>
          <span className="pill">{dates}</span>
          <h3>{role}</h3>
          <b>{company}</b>
          <p>{body}</p>
        </article>
      ))}
    </section>
  );
}
export function Profile() {
  return (
    <>
      <section id="about" className="page personal">
        <div className="duo reveal">
          <div>
            <span className="pill">About</span>
            <h2>Nicolò Poletto</h2>
            <h3>
              <em>Omnichannel Communication Specialist &amp; Web Designer</em>
            </h3>
          </div>
          <div>
            <p>
              Welcome to the website of Nicolò Poletto, an expert in omnichannel
              communication and web design. With my extensive experience in the
              field, I can help your company achieve its communication and
              business goals. Browse my portfolio and contact me today.
            </p>
            <dl>
              {[
                ["From", "Monza, IT"],
                ["Lives In", "Monza, IT"],
                ["Age", "23"],
              ].map(([label, v]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a
              className="pill action"
              href="/assets/CV-Nicolo-Poletto.pdf"
              download
            >
              Download CV ↓
            </a>
          </div>
        </div>
        <Skills />
        <div className="duo history">
          <Resume title="Education" entries={education} />
          <Resume title="Experience" entries={experience} />
        </div>
      </section>
      <section className="page personal" id="service">
        <span className="pill">Service</span>
        <h2>
          What can <em>I do?</em>
        </h2>
        <div className="services">
          {services.map(([title, text], i) => (
            <article className="service-card" key={title}>
              <span aria-hidden>{["Aa", "</>", "@", "↗"][i]}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
const posts = [
  "share:7537183881905516545",
  "ugcPost:7513238632409931776",
  "activity:7481029441109024769",
  "share:7473279421429399552",
  "ugcPost:7470757836982198272",
  "share:7467963909665239041",
  "share:7402735261719273472",
  "ugcPost:7371219654201151488",
  "ugcPost:7259941513403506688",
];
export function Blog() {
  const rail = useRef<HTMLDivElement>(null);
  function slide(direction: number) {
    const el = rail.current!;
    const [first, second] = el.querySelectorAll("iframe");
    if (!second) return;
    el.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return (
    <section className="page personal" id="blog">
      <div className="post-controls">
        <button className="pill" aria-label="Previous post" onClick={()=>slide(-1)}>←</button>
        <button className="pill" aria-label="Next post" onClick={()=>slide(1)}>→</button>
      </div>
      <h2>
        Posts <em>and articles</em>
      </h2>
      <div className="posts" ref={rail} data-lenis-prevent-touch tabIndex={0}>
        {posts.map((post, i) => (
          <iframe
            key={post}
            loading="lazy"
            title={"LinkedIn post " + (i + 1)}
            src={
              "https://www.linkedin.com/embed/feed/update/urn:li:" +
              post +
              "?collapsed=1"
            }
            height="650"
            width="504"
            allowFullScreen
          />
        ))}
      </div>
    </section>
  );
}
function compose(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body =
    data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
  window.location.href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(String(data.get("subject"))) +
    "&body=" +
    encodeURIComponent(body);
}
function Signature() {
  function bounce(event: React.MouseEvent<HTMLButtonElement>) {
    const glyph = event.currentTarget.querySelector("span")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    glyph.getAnimations().forEach((animation) => animation.cancel());
    const glow = {
      color: "#bcff32",
      textShadow: "0 0 .04em #85c000, 0 0 .16em #adff21, 0 0 .34em #beff49",
    };
    const frames: Keyframe[] = reduced
      ? [{ ...glow }, { ...glow, offset: 0.6 }, {}]
      : [
          { transform: "none", easing: "ease-out" },
          { transform: "translateY(.04em) scaleY(.91)", offset: .1, ...glow, easing: "ease-out" },
          { transform: "translateY(-.32em) rotate(var(--tilt))", offset: .38, ...glow, easing: "ease-in" },
          { transform: "translateY(.02em) scaleY(.95)", offset: .68, ...glow, easing: "ease-out" },
          { transform: "translateY(-.055em)", offset: .82, easing: "ease-in" },
          { transform: "none" },
        ];
    glyph.animate(frames, { duration: 720 });
  }
  return (
    <div className="signature" role="group" aria-label="Nicolò Poletto">
      {Array.from("Nicolò Poletto", (letter, index) =>
        letter === " " ? " " : (
          <button type="button" key={index} onClick={bounce}>
            <span>
              {index === 0 && <img src="/assets/beanie-side.webp" alt="" />}
              {letter}
            </span>
          </button>
        )
      )}
    </div>
  );
}

export function Contact() {
  return (
    <>
      <section id="contact" className="personal page duo">
        <h2>
          Get in <em>touch</em>
        </h2>
        <form onSubmit={compose}>
          <input
            required
            name="name"
            autoComplete="name"
            aria-label="Your Name"
            placeholder="Your Name"
          />
          <input
            required
            name="email"
            autoComplete="email"
            type="email"
            aria-label="Email Address"
            placeholder="Email Address"
          />
          <input
            required
            name="subject"
            aria-label="Subject"
            placeholder="Subject"
          />
          <textarea
            required
            rows={5}
            name="message"
            aria-label="Enter message here.."
            placeholder="Enter message here.."
          />
          <button className="pill action">Send Message ↗</button>
          <small>Opens your email app to review and send.</small>
        </form>
      </section>
      <footer className="end">
        <div className="footer-grid">
          <div>
            <h3>Where to find me</h3>Milano, IT
          </div>
          <div>
            <h3>Follow me</h3>
            {[
              ["Instagram", "https://instagram.com/nicopoletto"],
              [
                "Linkedin",
                "https://www.linkedin.com/in/nicolopoletto-digital-media-specialist-web-designer-omnichannel-communication-marketing/",
              ],
              ["Behance", "https://www.behance.net/nicolopoletto"],
            ].map(([label, url]) => (
              <a
                target="_blank"
                rel="noopener me"
                className="pill"
                href={url}
                key={label}
              >
                {label} ↗
              </a>
            ))}
          </div>
          <div>
            <h3>Contact me</h3>
            <a href={"mailto:" + email}>{email}</a>
            <br />
            <a href="tel:+393495120402">+39 349 512 0402</a>
          </div>
        </div>
        <Signature />
        <div className="copyright">
          <small>Copyright ©2026. All rights reserved.</small>
          <a className="pill" href="#home">
            ↑ Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
