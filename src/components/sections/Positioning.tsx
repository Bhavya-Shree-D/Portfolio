"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

export default function Positioning() {
  return (
    <section className="min-h-screen flex items-center py-20 border-t border-muted border-opacity-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex gap-8"
        >
          {/* Gold Left Border */}
          <div className="w-px bg-gold opacity-60 shrink-0" />

          {/* Statement */}
          <h2
            className="font-cormorant font-light italic text-foreground"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", lineHeight: 1.3 }}
          >
            I don't just fill roles.
            <br />
            I understand what makes a developer
            <br />
            <span className="text-gold">genuinely exceptional.</span>
          </h2>
        </motion.div>
      </Container>
    </section>
  );
}