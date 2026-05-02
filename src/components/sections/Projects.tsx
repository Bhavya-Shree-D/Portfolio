"use client";

import { motion } from "framer-motion";
import { projectsData } from "@/lib/data";
import { useSectionInView } from "@/hooks/useSectionInView";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function SkillProofArt() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] via-[#252525] to-[#1C1C1C]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-52 border border-muted/20 rounded-sm opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-52 border border-gold/20 rounded-sm translate-x-3 translate-y-3 opacity-40" />
      <div className="absolute top-[35%] left-[20%] right-[20%] h-px bg-muted/10" />
      <div className="absolute top-[45%] left-[25%] right-[30%] h-px bg-muted/10" />
      <div className="absolute top-[55%] left-[20%] right-[25%] h-px bg-muted/10" />
      <div className="absolute top-[30%] right-[25%] w-3 h-3 border border-gold/40 rounded-full" />
      <div className="absolute bottom-[30%] left-[25%] w-2 h-2 bg-gold/30 rounded-full" />
      <div className="absolute top-[40%] left-[30%] w-px h-8 bg-gold/20 rotate-45" />
    </div>
  );
}

function NGOArt() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C] via-[#252525] to-[#1C1C1C]">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-56 border-t-2 border-l-2 border-r-2 border-gold/20 rounded-t-full opacity-40" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-44 border-t border-l border-r border-muted/20 rounded-t-full opacity-50" />
      <div className="absolute bottom-0 left-[30%] w-px h-32 bg-muted/20" />
      <div className="absolute bottom-0 right-[30%] w-px h-32 bg-muted/20" />
      <div className="absolute top-[25%] left-[20%] grid grid-cols-4 gap-3 opacity-30">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-gold rounded-full" />
        ))}
      </div>
      <div className="absolute top-[60%] right-[15%] grid grid-cols-3 gap-2 opacity-20">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-muted rounded-full" />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useSectionInView("projects");

  const arts = [<SkillProofArt key="sp" />, <NGOArt key="ngo" />];

  return (
    <section
  ref={sectionRef}
  id="projects"
  className="py-24 lg:py-32 border-t border-muted/20"
>
      <Container>
        <SectionHeading index="03" title="Projects" />

        <div className="flex flex-col gap-24 md:gap-32">
          {projectsData.map((project, i) => {
            const isLeft = i % 2 === 0; // SkillProof = left card, NGO = right card

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={`group flex flex-col md:flex-row gap-8 md:gap-12 items-center ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* CSS Card */}
                <div className="relative w-full md:w-1/2 aspect-[4/3] overflow-hidden bg-[#252525]">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    {arts[i]}
                  </div>
                  {/* Default title on card */}
                  <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 md:group-hover:opacity-0">
                    <h3 className="font-cormorant text-3xl md:text-4xl italic text-foreground text-center px-6 drop-shadow-lg">
                      {project.title}
                    </h3>
                  </div>
                  {/* Darken on hover */}
                  <div className="absolute inset-0 bg-background/0 md:group-hover:bg-background/60 transition-colors duration-500" />
                </div>

                {/* Text Content */}
                <div
                  className={`w-full md:w-1/2 transition-all duration-500 ${
                    // Mobile: always visible. Desktop: hidden by default, visible on hover
                    "opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-x-0"
                  } ${isLeft ? "md:text-left" : "md:text-right"}`}
                >
                  <p className="font-jetbrains text-[11px] text-gold tracking-[0.2em] uppercase mb-4">
                    {project.subtitle}
                  </p>
                  <h3 className="font-cormorant text-3xl md:text-4xl italic text-foreground mb-6">
                    {project.title}
                  </h3>
                  <div
                    className={`w-12 h-px bg-gold mb-6 ${
                      isLeft ? "" : "md:ml-auto"
                    }`}
                  />
                  <p className="font-dm-sans text-sm text-muted leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <div
                    className={`flex flex-wrap gap-x-4 gap-y-2 ${
                      isLeft ? "" : "md:justify-end"
                    }`}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-jetbrains text-[10px] text-muted/70 tracking-widest uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}