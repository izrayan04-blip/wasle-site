"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { GridBackground } from "@/components/graphics/GridBackground";

const text =
  "Une bonne communication digitale ne repose pas uniquement sur de beaux visuels ou un beau site. Elle repose sur une compréhension claire du projet, de son public et de ses objectifs. WASLE structure chaque mission avant de concevoir les contenus et les outils qui lui donneront vie.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const color = useTransform(progress, range, ["#50565F", "#F5F7FA"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export function Positioning() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.82", "start 0.28"],
  });

  const words = text.split(" ");

  return (
    <section className="relative overflow-hidden bg-deep-navy py-28 sm:py-36">
      <GridBackground fine />
      <Container className="relative">
        <div className="mx-auto max-w-4xl">
          <Kicker>Positionnement</Kicker>
          <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-arctic-white sm:text-3xl">
            De l&apos;idée à une présence digitale <span className="text-gradient-blue">cohérente</span>.
          </h2>

          <div ref={ref} className="mt-10">
            <p className="text-2xl font-medium leading-relaxed sm:text-[2rem] sm:leading-[1.4]">
              {reduce
                ? <span className="text-arctic-white">{text}</span>
                : words.map((w, i) => {
                    const start = i / words.length;
                    const end = start + 1 / words.length;
                    return (
                      <Word key={i} progress={scrollYProgress} range={[start, end]}>
                        {w}
                      </Word>
                    );
                  })}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
