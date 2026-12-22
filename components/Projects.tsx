import { useState, useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const filters = ["All", "Web development", "Graphic design", "SEO"];
const projects = [
  {
    image: "bap-beahnce1",
    tag: "Web design",
    title: "BAP Solutions",
    href: "https://www.bapsolutions.it/",
    description: "A creative agency’s identity and digital services in one website.",
    action: "Explore website",
    category: "Web development",
  },
  {
    image: "eraki",
    tag: "Web design",
    title: "Era-ki",
    href: "https://era-ki.com/",
    description: "A site introducing the group, its businesses and what they do.",
    action: "Explore website",
    category: "Web development",
  },
  {
    image: "markitdown-app",
    tag: "Web app",
    title: "Markdown Tool",
    href: "https://huggingface.co/spaces/NicoP9/markdown-app",
    description: "A lightweight app for converting text to Markdown.",
    action: "Explore the app",
    category: "Web development",
  },
  {
    image: "ncss",
    tag: "Web design",
    title: "Nuova Car Sistem Service",
    href: "https://ncss.netlify.app/",
    description: "A guide to an automotive workshop’s services.",
    action: "Explore website",
    category: "Web development",
  },
  {
    image: "301f-bs",
    tag: "Web design",
    title: "Brevetti Stendalto — 301F",
    href: "https://301f-brevetti-stendalto.netlify.app/",
    description: "A product site explaining the 301F cable carrier range.",
    action: "Explore website",
    category: "Web development",
  },
  {
    image: "simco-timeline",
    tag: "Webflow",
    title: "Simco Consulting History",
    href: "https://history-of-simco-consulting.webflow.io/",
    description: "An interactive timeline of a logistics consultancy’s history.",
    action: "View project",
    category: "Web development",
  },
  {
    image: "dare-clan",
    tag: "SEO",
    title: "Dare Clan — SEO Strategy",
    href: "https://www.bapsolutions.it/dare-clan",
    description: "An organic search strategy for an engagement platform.",
    action: "Read case study",
    category: "SEO",
  },
  {
    image: "xpg-checker",
    tag: "Web app",
    title: "XPG Checker",
    href: "https://xpg-xpa.koyeb.app/",
    description: "Compare XPG data across the top five football leagues.",
    action: "Explore the app",
    category: "Web development",
  },
  {
    image: "mirage-menu",
    tag: "Digital menu",
    title: "Mirage Lounge Bar",
    href: "https://www.bapsolutions.it/mirage-lounge-bar",
    description: "A digital menu for browsing the bar’s cocktails.",
    action: "View digital menu",
    category: "Web development",
  },
  {
    image: "rollup-banner-portfolio",
    tag: "Print",
    title: "Event Roll-up",
    href: "/assets/work/roll-up.jpg",
    description: "A printed roll-up banner for an industry event.",
    action: "Download artwork",
    category: "Graphic design",
  },
  {
    image: "veste-piada",
    tag: "Web design",
    title: "Veste Piada",
    href: "https://vestepiada.it/",
    description: "A website showcasing the menu and visual identity of a piadina shop.",
    action: "Explore website",
    category: "Web development",
  },
  {
    image: "isc-10years",
    tag: "Branding",
    title: "ISC — 10 Years Logo Special Edition",
    href: "https://www.behance.net/gallery/176207141/ISC-celebrate-10-Years-logo-special-edition",
    description: "A commemorative take on the ISC logo for its tenth anniversary.",
    action: "View design",
    category: "Graphic design",
  },
  {
    image: "logistics-group",
    tag: "Print",
    title: "Logistics Groups — Event Banners",
    href: "https://www.behance.net/gallery/167397519/Logistic-groups-banner-for-events",
    description: "Print graphics for logistics industry events.",
    action: "View design",
    category: "Graphic design",
  },
  {
    image: "mlc-consulting",
    tag: "Graphic design",
    title: "MLC Consulting",
    href: "https://www.behance.net/gallery/167397101/Digital-Marketing-B2b-agency-promotion",
    description: "Promotional graphics for a B2B marketing agency.",
    action: "View project",
    category: "Graphic design",
  },
  {
    image: "mlc-seochecklist",
    tag: "SEO · PDF",
    title: "SEO Checklist",
    href: "/assets/work/seo-checklist.pdf",
    description: "A practical guide to checking a website’s SEO.",
    action: "Read the PDF",
    category: "SEO",
  },
];
export default function Projects() {
  const [filter, setFilter] = useState("All");
  useLayoutEffect(() => {
    if (ScrollTrigger.getAll().length) ScrollTrigger.refresh();
  }, [filter]);
  return (
    <section className="page personal" id="work">
      <h2>
        Selected <em>Work</em>
      </h2>
      <div className="filters" role="group" aria-label="Portfolio">
        {filters.map((name) => (
          <button
            key={name}
            className="pill"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="fallback">
        A selection of digital, creative and communication projects.{" "}
        <a
          href="https://nicolopoletto.netlify.app/"
          target="_blank"
          rel="noopener"
        >
          Open portfolio separately.
        </a>
      </p>
      <div className="grid md:grid-cols-2">
        {projects.map(
          ({ image, tag, title, href, description, action, category }, i) =>
            filter === "All" || filter === category ? (
              <a
                key={image}
                className="tile demo project"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                download={image === "rollup-banner-portfolio"}
              >
                <div className="canvas">
                  <img
                    src={"/assets/work/" + image + ".webp"}
                    alt=""
                    width="1280"
                    height="960"
                    loading="lazy"
                  />
                  <b className="pill">{tag}</b>
                </div>
                <footer>
                  <small className="float-right">
                    {String(i + 1).padStart(2, "0")}
                  </small>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span>{action} ↗</span>
                </footer>
              </a>
            ) : null,
        )}
      </div>
    </section>
  );
}
