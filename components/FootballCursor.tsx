import { useEffect, useRef } from "react";

export function FootballCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = cursor.current!;
    const ball = root.querySelector("i")!;
    const route = trail.current!;
    const line = route.querySelector("path")!;
    const start = route.querySelector("g")!;
    const burst = root.querySelector(".kick-burst")!;
    const shadow = root.querySelector(".ball-shadow")!;
    const points: { x: number; y: number; time: number }[] = [];
    const enabled = matchMedia(
      "(any-pointer: fine) and (any-hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      angle = 0;
    let frame = 0;
    let shots: Animation[] = [];
    let previous = 0;

    function clearTrail() {
      points.length = 0;
      route.style.visibility = "hidden";
    }

    function drawTrail(time: number) {
      while (points.length && time - points[0].time > 155) points.shift();
      while (
        points.length &&
        Math.hypot(x - points[0].x, y - points[0].y) > 180
      )
        points.shift();
      points.push({ x, y, time });
      const first = points[0];
      const distance = Math.hypot(x - first.x, y - first.y);
      if (distance < 32) {
        route.style.visibility = "hidden";
        return;
      }
      route.style.visibility = "visible";
      route.style.opacity = String(Math.min(0.85, (distance - 32) / 80));
      start.setAttribute("transform", `translate(${first.x} ${first.y})`);
      line.setAttribute(
        "d",
        "M" + points.map((p) => `${p.x},${p.y}`).join(" L"),
      );
    }

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      shots.forEach((s) => s.cancel());
      clearTrail();
      root.style.visibility = "hidden";
    }

    function roll(time: number) {
      const dt = Math.min(34, time - previous);
      previous = time;
      const dx = targetX - x;
      const dy = targetY - y;
      const moving = Math.hypot(dx, dy) > 0.5;
      const step = moving ? 1 - Math.exp(-dt / 40) : 1;
      if (moving && !points.length) points.push({ x, y, time });
      x += dx * step;
      y += dy * step;
      angle += ((dx + dy * 0.5) * step) / 12;
      root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ball.style.transform = `rotate(${angle}rad)`;
      drawTrail(time);
      frame = moving ? requestAnimationFrame(roll) : 0;
      if (!moving) clearTrail();
    }

    function follow(event: PointerEvent) {
      const target = event.target;
      if (
        !enabled.matches ||
        event.pointerType !== "mouse" ||
        !(target instanceof Element) ||
        target.closest(
          "input, textarea, select, [contenteditable], .keep-up, .match-ball",
        )
      ) {
        hide();
        return;
      }
      root.classList.toggle(
        "on-link",
        !!target.closest("a, button, [role=button]"),
      );
      targetX = Math.min(innerWidth - 24, event.clientX + 25);
      targetY = Math.min(innerHeight - 24, event.clientY + 27);
      if (root.style.visibility !== "visible") {
        x = targetX;
        y = targetY;
        root.style.visibility = "visible";
      }
      if (!frame) frame = requestAnimationFrame(roll);
    }

    function kick(event: PointerEvent) {
      if (
        event.button !== 0 ||
        event.pointerType !== "mouse" ||
        root.style.visibility !== "visible"
      )
        return;
      shots.forEach((s) => s.cancel());
      const side = x > innerWidth - 90 ? -1 : 1;
      const lift = y < 85 ? 1 : -1;
      shots = [
        ball.animate(
          [
            {
              translate: "0 0",
              rotate: "0deg",
              scale: "1.22 .78",
              easing: "ease-out",
            },
            {
              translate: `${side * 30}px ${lift * 60}px`,
              rotate: `${side * 190}deg`,
              scale: "1.4",
              offset: 0.38,
              easing: "ease-in",
            },
            {
              translate: "0 0",
              rotate: `${side * 315}deg`,
              scale: "1.2 .78",
              offset: 0.73,
              easing: "ease-out",
            },
            {
              translate: "0 -10px",
              rotate: `${side * 340}deg`,
              scale: "1",
              offset: 0.86,
              easing: "ease-in",
            },
            { translate: "0 0", rotate: `${side * 360}deg`, scale: "1" },
          ],
          540,
        ),
        burst.animate(
          [
            { transform: "scale(.24) rotate(-18deg)", opacity: 1 },
            { transform: "scale(.9) rotate(0deg)", opacity: 1, offset: 0.46 },
            { transform: "scale(1.2) rotate(8deg)", opacity: 0 },
          ],
          { duration: 350, easing: "ease-out" },
        ),
        shadow.animate(
          [
            { scale: "1", opacity: 0.4 },
            { scale: ".45", opacity: 0.12, offset: 0.38 },
            { scale: "1.2", opacity: 0.45, offset: 0.73 },
            { scale: "1", opacity: 0 },
          ],
          540,
        ),
      ];
    }

    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("pointermove", follow, { signal });
    window.addEventListener("pointerdown", kick, { signal });
    document.documentElement.addEventListener("pointerleave", hide, { signal });
    window.addEventListener("blur", hide, { signal });
    enabled.addEventListener("change", hide, { signal });
    return () => {
      hide();
      controller.abort();
    };
  }, []);

  return (
    <>
      <svg ref={trail} className="pass-trail" aria-hidden="true">
        <path strokeDasharray="5 6" />
        <g>
          <circle r="4" />
          <path d="M12 -12l6 -6m-6 0l6 6" stroke="var(--pink)" />
        </g>
      </svg>
      <div ref={cursor} aria-hidden="true" className="football-cursor">
        <svg className="ball-target" viewBox="-24 -24 48 48">
          <circle r="18" strokeDasharray="20 8.274" transform="rotate(13)" />
          <path
            d="M-23 0h8M23 0h-8M0 -23v8M0 23v-8"
            stroke="var(--lime)"
            strokeWidth="3"
          />
        </svg>
        <span className="ball-shadow" />
        <svg className="kick-burst" viewBox="-40 -40 80 80">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              fill={["var(--lime)", "currentColor", "var(--pink)"][i % 3]}
              d={i % 2 ? "M-2 -18L0 -32L3 -19Z" : "M-2 -15L-4 -35L2 -38L2 -15Z"}
            />
          ))}
        </svg>
        <i className="skill-object" />
      </div>
    </>
  );
}
