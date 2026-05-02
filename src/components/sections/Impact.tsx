"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/data";
import { useSectionInView } from "@/hooks/useSectionInView";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function AnimatedNumber({ value }: { value: string }) {
  const hasPlus = value.includes("+");
  const numericValue = parseInt(value.replace("+", ""));
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, motionValue, numericValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent =
          Math.floor(latest) + (hasPlus ? "+" : "");
      }
    });
  }, [springValue, hasPlus]);

  return <span ref={ref}>0{hasPlus ? "+" : ""}</span>;
}

export default function Impact() {
  const sectionRef = useSectionInView("impact");

  return (
    <section ref={sectionRef} id="impact" className="min-h-screen flex items-center py-20 border-t border-muted border-opacity-20">
      <Container>
        <SectionHeading index="01" title="Recruitment Impact" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4"
            >
              {/* Big Number */}
              <div
                className="font-cormorant font-light text-foreground"
                style={{ fontSize: "clamp(4rem, 8vw, 7rem)", lineHeight: 1 }}
              >
                <AnimatedNumber value={stat.value} />
              </div>

              {/* Thin Gold Line */}
              <div className="w-12 h-px bg-gold" />

              {/* Label */}
              <p className="font-jetbrains text-sm text-foreground tracking-wide">
                {stat.label}
              </p>

              {/* Meta */}
              <p className="font-jetbrains text-xs text-muted tracking-widest">
                {stat.meta}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Context */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="font-cormorant italic text-muted text-xl mt-20 max-w-2xl"
        >
          As Placement Coordinator for MCA 2024–26 at PES University —
          supporting end-to-end campus recruitment operations alongside
          the PESU placement cell.
        </motion.p>
      </Container>
    </section>
  );
}