import { useState, useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const filters = ["All", "Web development", "Graphic design", "SEO"];
const projects = [
  {
    image: "bap-beahnce1",
    tag: "Web design",
    title: "Bap Solutions",
    href: "https://www.bapsolutions.it/",
    description: "Web Agency",
    action: "view site",
    category: "Web development",
  },
  {
    image: "eraki",
    tag: "Web design",
    title: "Era-ki",
    href: "https://era-ki.com/",
    description: "Business Group",
    action: "view site",
    category: "Web development",
  },
  {
    image: "markitdown-app",
    tag: "Web app",
    title: "Markdown Tool",
    href: "https://huggingface.co/spaces/NicoP9/markdown-app",
    description: "Markdown Converter",
    action: "view site",
    category: "Web development",
  },
  {
    image: "ncss",
    tag: "Web design",
    title: "Nuova Car Sistem Service",
    href: "https://ncss.netlify.app/",
    description: "Car System Service",
    action: "view site",
    category: "Web development",
  },
  {
    image: "301f-bs",
    tag: "Web design",
    title: "Brevetti Stendalto",
    href: "https://301f-brevetti-stendalto.netlify.app/",
    description: "Cable chain production",
    action: "view site",
    category: "Web development",
  },
  {
    image: "simco-timeline",
    tag: "Webflow",
    title: "Simco Consulting History",
    href: "https://history-of-simco-consulting.webflow.io/",
    description: "Logistics Consulting",
    action: "view site",
    category: "Web development",
  },
  {
    image: "dare-clan",
    tag: "SEO",
    title: "SEO Strategy Dare Clan",
    href: "https://www.bapsolutions.it/dare-clan",
    description: "Engagement Platform",
    action: "read the case study",
    category: "SEO",
  },
  {
    image: "xpg-checker",
    tag: "Web app",
    title: "XPG Checker TOP 5 League",
    href: "https://xpg-xpa.koyeb.app/",
    description: "XPG Checker",
    action: "XPG Checker",
    category: "Web development",
  },
  {
    image: "mirage-menu",
    tag: "Digital menu",
    title: "Mirage Lounge Bar",
    href: "https://www.bapsolutions.it/mirage-lounge-bar",
    description: "Cocktail bar",
    action: "view digital menù",
    category: "Web development",
  },
  {
    image: "rollup-banner-portfolio",
    tag: "Print",
    title: "Roll up for event",
    href: "/assets/work/roll-up.jpg",
    description: "Logistics blog",
    action: "download roll up",
    category: "Graphic design",
  },
  {
    image: "veste-piada",
    tag: "Web design",
    title: "Veste Piada",
    href: "https://vestepiada.it/",
    description: "Burger & Piadina shop",
    action: "view site",
    category: "Web development",
  },
  {
    image: "isc-10years",
    tag: "Branding",
    title: "ISC Logo special edition",
    href: "https://www.behance.net/gallery/176207141/ISC-celebrate-10-Years-logo-special-edition",
    description: "Supply chain & Automation blog",
    action: "view project",
    category: "Graphic design",
  },
  {
    image: "logistics-group",
    tag: "Print",
    title: "Banner for events",
    href: "https://www.behance.net/gallery/167397519/Logistic-groups-banner-for-events",
    description: "Logistic groups events",
    action: "view project",
    category: "Graphic design",
  },
  {
    image: "mlc-consulting",
    tag: "Graphic design",
    title: "MLC Consulting",
    href: "https://www.behance.net/gallery/167397101/Digital-Marketing-B2b-agency-promotion",
    description: "Digital Marketing B2B Agency",
    action: "view project",
    category: "Graphic design",
  },
  {
    image: "mlc-seochecklist",
    tag: "SEO · PDF",
    title: "SEO Checklist MLC",
    href: "/assets/work/seo-checklist.pdf",
    description: "Digital Marketing B2B Agency",
    action: "read the pdf",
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
        See my <em>work</em>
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
        If you don't see this section correctly,{" "}
        <a
          href="https://nicolopoletto.netlify.app/"
          target="_blank"
          rel="noopener"
        >
          click here.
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
