import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function motion(frame: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const content = frame.firstElementChild as HTMLElement;
  const media = gsap.matchMedia();
  const visible = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("running", e.isIntersecting),
      ),
    { root: frame },
  );
  frame.querySelectorAll(".demo,.hero").forEach((el) => visible.observe(el));
  media.add(
    "(prefers-reduced-motion:no-preference)",
    () => {
      const lenis = new Lenis({
        wrapper: frame,
        content,
        duration: 1.18,
        anchors: true,
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      const track = (trigger: string) =>
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger,
              scroller: frame,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.62,
              invalidateOnRefresh: true,
            },
          })
          .to({}, { duration: 100 }, 0);
      const hero = track("#home");
      hero
        .to("header", { yPercent: -130, autoAlpha: 0, duration: 12 }, 0)
        .to(
          ".intro",
          { filter: "blur(15px)", yPercent: -32, opacity: 0, duration: 15 },
          0,
        )
        .to(".ink,.hello", { autoAlpha: 0, scale: 0.88, duration: 10 }, 3)

        .to(".symbols", { scale: 1.35, opacity: 0, duration: 16 }, 0)
        .to(
          ".hat",
          { yPercent: -98, rotation: -8, duration: 26, ease: "power1.in" },
          14,
        )
        .to(
          ".hat",
          {
            y: () => -frame.clientHeight * 0.65,
            yPercent: -100,
            rotation: 1,
            duration: 21,
            ease: "power1.in",
          },
          40,
        )
        .to(".specs", { yPercent: -125, duration: 8, ease: "power1.in" }, 39)
        .to(
          ".specs",
          {
            y: () => -frame.clientHeight * 0.85,
            yPercent: -120,
            rotation: 12,
            duration: 13,
            ease: "power1.inOut",
          },
          47,
        )
        .fromTo(
          ".next",
          { autoAlpha: 0, y: 35, filter: "blur(18px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 9 },
          61,
        )
        .to(
          ".next",
          { autoAlpha: 0, y: -35, filter: "blur(12px)", duration: 7 },
          78,
        )
        .to(
          ".portrait",
          {
            yPercent: -37,
            scale: 0.86,
            filter: "blur(10px)",
            opacity: 0,
            duration: 19,
          },
          81,
        );
      const manifest = track("#manifesto");
      frame.querySelectorAll(".manifesto span").forEach((s, i) => {
        manifest.fromTo(s, { "--line-ink": "0%" }, { "--line-ink": "100%", duration: 8 }, 5 + i * 22).from(
          s.querySelector("b"),
          {
            "--sticker-fill": "0%",
            scale: 0.91,
            rotation: i % 2 ? -6 : 6,
            duration: 10,
            ease: "back.out(2)",
          },
          i * 22,
        );
      });

      const enter = (
        trigger: string | Element,
        start = "top 93%",
        end = "top 54%",
      ) => ({ trigger, scroller: frame, start, end, scrub: 0.65 });
      for (const el of frame.querySelectorAll(
        ".reveal, .service-card, .resume",
      )) {
        gsap.from(el, {
          y: 38,
          opacity: 0,
          scrollTrigger: enter(el, "top 100%", "top 81%"),
        });
      }
      gsap.from(".signature button", {
        yPercent: 45,
        opacity: 0,
        stagger: 0.05,
        ease: "back.out(1.6)",
        scrollTrigger: enter(".signature", "top 99%", "top 70%"),
      });
      const skills = frame.querySelector<HTMLElement>("#skills")!;
      const stages =
        skills.querySelectorAll<HTMLButtonElement>(".skill-tabs button");
      const journey = ScrollTrigger.create({
        trigger: skills,
        scroller: frame,
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress }) => {
          if (window.innerHeight <= 620) return;
          skills.dispatchEvent(
            new CustomEvent("skillchange", {
              detail: Math.min(
                stages.length - 1,
                Math.floor(progress * stages.length),
              ),
            }),
          );
        },
      });
      function seekSkill(event: Event) {
        if (window.innerHeight <= 620) return;
        const index = Number(
          (event.currentTarget as HTMLElement).dataset.index,
        );
        lenis.scrollTo(
          journey.start +
            ((journey.end - journey.start) * (index + 0.5)) / stages.length,
          { immediate: true },
        );
      }
      stages.forEach((button) => button.addEventListener("click", seekSkill));
      const move = (e: PointerEvent) => {
        if (
          e.pointerType !== "mouse" ||
          frame.scrollTop > frame.clientHeight * 0.1
        )
          return;
        const box = frame.getBoundingClientRect(),
          x = e.clientX - box.x,
          y = e.clientY - box.y;
        const dx = x / box.width - 0.5,
          dy = y / box.height - 0.5;
        gsap.to(".symbols span,.hello img,.hat img,.specs img", {
          x: (i) => dx * (i < 18 ? 25 + i * 3 : 9),
          y: (i) => dy * (i < 18 ? 17 + i * 3 : 8),
          duration: 0.65,
          overwrite: "auto",
        });
        gsap.to(".cursor", {
          x,
          y,
          autoAlpha: Math.abs(dx) < 0.16 && dy > 0 ? 0.75 : 0,
          duration: 0.19,
          overwrite: true,
        });
      };
      frame.addEventListener("pointermove", move);
      const hide = () => {
        if (frame.scrollTop > frame.clientHeight * 0.1)
          gsap.set(".cursor", { opacity: 0 });
      };
      frame.addEventListener("scroll", hide);
      const refresh = () => ScrollTrigger.refresh();
      const resize = new ResizeObserver(refresh);
      resize.observe(frame);
      return () => {
        resize.disconnect();
        stages.forEach((button) =>
          button.removeEventListener("click", seekSkill),
        );

        frame.removeEventListener("scroll", hide);
        frame.removeEventListener("pointermove", move);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    frame,
  );
  return () => {
    visible.disconnect();
    media.revert();
  };
}
