"use client";
import { useLayoutEffect, useRef } from "react";
import { Hero, Quote } from "../components/Hero";
import { Profile, Blog, Contact } from "../components/Personal";
import Projects from "../components/Projects";
import { motion } from "../components/motion";
import { FootballCursor } from "../components/FootballCursor";

export default function Page() {
  const frame = useRef<HTMLElement>(null);
  useLayoutEffect(() => motion(frame.current!), []);
  return (
    <>
      <FootballCursor />
      <main
        ref={frame}
        className={process.env.NEXT_PUBLIC_FULL_SCREEN === "true" ? "full" : ""}
      >
        <div className="content">
          <Hero />
          <Profile />
          <Quote />
          <Projects />
          <Blog />
          <Contact />
        </div>
      </main>
    </>
  );
}
