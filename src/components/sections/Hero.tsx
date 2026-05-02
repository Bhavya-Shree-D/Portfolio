"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative">
      <Container className="text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <span className="font-jetbrains text-xs text-gold tracking-widest border border-gold border-opacity-40 px-4 py-2">
            OPEN TO OPPORTUNITIES
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-cormorant font-light italic text-foreground mb-6"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", lineHeight: 1.05 }}
        >
          {personalInfo.name}
        </motion.h1>

        {/* Thin Gold Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-24 h-px bg-gold mx-auto mb-6 block"
        />

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-jetbrains text-sm font-light text-gold tracking-widest mb-4"
        >
          IT Recruiter | Technical Liaison | Bengaluru
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-cormorant text-xl italic text-muted font-light"
        >
          Bridging the gap between code and culture.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex items-center justify-center gap-6 mt-12"
        >
          <a
            href="#impact"
            className="font-jetbrains text-xs text-background bg-gold px-8 py-3 tracking-widest hover:opacity-80 transition-opacity duration-300"
          >
            VIEW MY WORK
          </a>
          <a
            href="#contact"
            className="font-jetbrains text-xs text-gold border border-gold px-8 py-3 tracking-widest hover:bg-gold hover:text-background transition-all duration-300"
          >
            LET'S TALK
          </a>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-jetbrains text-xs text-muted tracking-widest">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-muted opacity-50"
        />
      </motion.div>
    </section>
  );
}