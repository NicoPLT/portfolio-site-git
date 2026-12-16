import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function Fan() {
  const [hits, setHits] = useState<number | null>(null);
  const ball = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (hits === null) return;
    const target = ball.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flight = reduced
      ? null
      : target.animate(
          [
            {
              transform: "translateY(0)",
              easing: "cubic-bezier(.33,.67,.67,1)",
            },
            {
              transform: "translateY(-46dvh)",
              offset: 0.45,
              easing: "cubic-bezier(.33,0,.67,.33)",
            },
            { transform: "translateY(0)" },
          ],
          { duration: Math.max(1050, 2050 - hits * 90), iterations: 2 },
        );
    const end = window.setTimeout(
      () => setHits(null),
      reduced ? 5000 : Math.max(1050, 2050 - hits * 90) * 2,
    );
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHits(null);
    };
    const main = document.querySelector("main");
    const origin = main?.scrollTop ?? 0;
    const stop = () => {
      if (main && Math.abs(main.scrollTop - origin) > 60) setHits(null);
    };
    main?.addEventListener("scroll", stop);
    document.addEventListener("keydown", close);
    return () => {
      clearTimeout(end);
      flight?.cancel();
      main?.removeEventListener("scroll", stop);
      document.removeEventListener("keydown", close);
    };
  }, [hits]);
  return (
    <>
      <button className="fan" type="button" onClick={() => setHits(0)}>
        A huge football fan.
      </button>
      {hits !== null &&
        createPortal(
          <>
            <output className="kick-score">
              {hits === 0
                ? "Tap the ball!"
                : hits === 3
                  ? "Hat-trick! × 3"
                  : "Keep-ups × " + hits}
            </output>
            <button
              ref={ball}
              type="button"
              className="keep-up"
              aria-label="Kick the ball"
              onClick={() => setHits((h) => (h ?? 0) + 1)}
            >
              <i className="skill-object" aria-hidden />
            </button>
          </>,
          document.body,
        )}
    </>
  );
}

export function MatchBall() {
  const [goals, score] = useState(0);
  return (
    <>
      <button
        type="button"
        className="match-ball"
        aria-label="Shoot at goal"
        onClick={() => score((n) => n + 1)}
      >
        <i key={goals} aria-hidden className="skill-object" />
      </button>
      {goals > 0 && (
        <div className="goal" role="status" key={goals}>
          <span>{goals % 3 === 0 ? "HAT-TRICK!" : "GOOOAL!"}</span>
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 100) + "%",
                animationDelay: (i % 5) * 0.07 + "s",
                backgroundColor: ["#fc385e", "#fff", "#c2f34b"][i % 3],
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
