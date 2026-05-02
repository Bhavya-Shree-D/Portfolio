"use client";

import { motion } from "framer-motion";
import { differentiator } from "@/lib/data";
import { useSectionInView } from "@/hooks/useSectionInView";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Differentiator() {
  const sectionRef = useSectionInView("differentiator");

  return (
   <section
  ref={sectionRef}
  id="differentiator"
  className="min-h-screen flex items-center py-20 border-t border-muted border-opacity-20"
>
  <div className="w-full xl:pl-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <SectionHeading index="02" title="Why I'm Different" />

          {/* Headers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 mb-12">
            <p className="font-jetbrains text-xs text-muted tracking-[4px] uppercase">
              Non‑Tech Recruiters
            </p>
            <p className="font-jetbrains text-xs text-gold tracking-[4px] uppercase">
              Bhavya Shree D
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-muted opacity-20 mb-16" />

          {/* Comparison Rows */}
          <div className="flex flex-col divide-y divide-muted divide-opacity-10">
            {differentiator.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 py-10 group"
              >
                <p className="font-cormorant text-2xl md:text-3xl italic text-muted group-hover:text-foreground transition-colors duration-500">
                  {item.others}
                </p>
                <p className="font-cormorant text-2xl md:text-3xl italic text-foreground group-hover:text-gold transition-colors duration-500">
                  {item.bhavya}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Statement */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-24 flex gap-8 max-w-3xl"
          >
            <div className="w-px bg-gold opacity-70 shrink-0 mt-2" />
            <p className="font-cormorant italic text-muted text-2xl md:text-3xl leading-tight">
              My technical background is not a side note.
              <br />
              It is the reason I can recruit better.
            </p>
          </motion.div>
        </div>
      </Container>
      </div>
    </section>
  );
}