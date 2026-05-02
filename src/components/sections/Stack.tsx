"use client";

import { motion } from "framer-motion";
import { stackData } from "@/lib/data";
import { useSectionInView } from "@/hooks/useSectionInView";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Stack() {
  const sectionRef = useSectionInView("stack");

  return (
<section
  ref={sectionRef}
  id="stack"
  className="min-h-screen flex items-center py-20 border-t border-muted/20"
>
  <div className="w-full xl:pl-16">
      <Container>
        <SectionHeading index="04" title="The Stack" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Recruitment Stack */}
          <div className="space-y-8">
            <p className="font-jetbrains text-xs text-foreground tracking-[4px] uppercase mb-10">
              Recruitment Stack
            </p>
            {stackData.recruitment.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row sm:gap-6 sm:items-baseline gap-2"
              >
                <span className="sm:w-36 shrink-0 font-jetbrains text-[10px] text-muted/60 tracking-widest uppercase">
                  {group.category}
                </span>
                <span className="font-cormorant text-xl md:text-2xl italic text-foreground/90 leading-snug">
                  {group.items.join("  ·  ")}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Engineering Stack */}
          <div className="space-y-8">
            <p className="font-jetbrains text-xs text-foreground tracking-[4px] uppercase mb-10">
              Engineering Stack
            </p>
            {stackData.engineering.map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row sm:gap-6 sm:items-baseline gap-2"
              >
                <span className="sm:w-36 shrink-0 font-jetbrains text-[10px] text-muted/60 tracking-widest uppercase">
                  {group.category}
                </span>
                <span className="font-cormorant text-xl md:text-2xl italic text-foreground/90 leading-snug">
                  {group.items.join("  ·  ")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
        </div>
    </section>
  );
}