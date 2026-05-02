"use client";

import { motion } from "framer-motion";
import { contactInfo } from "@/lib/data";
import { useSectionInView } from "@/hooks/useSectionInView";
import SectionHeading from "@/components/ui/SectionHeading";
import { Mail, ExternalLink, Code, Phone } from "lucide-react";

export default function Contact() {
  const sectionRef = useSectionInView("contact");

  const methods = [
    {
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: contactInfo.linkedin,
      icon: ExternalLink,
      external: true,
    },
    {
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
      icon: Phone,
      external: false,
    },
    {
      label: "GitHub",
      value: "View GitHub",
      href: contactInfo.github,
      icon: Code,
      external: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 lg:py-32 border-t border-muted/20"
    >
      <div className="px-6 md:px-12 lg:px-16">
        <SectionHeading index="05" title="Contact" />
      </div>

      <div className="px-6 md:px-12 lg:px-16 mt-16">
        {/* flex justify-center traps centering inside the main column only */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-2xl">
            
            {/* Headline + description — centered */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2
                className="font-cormorant font-light italic text-foreground leading-[1] mb-8"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
              >
                Let&apos;s connect.
              </h2>

              <p className="font-dm-sans text-sm md:text-base text-muted leading-relaxed max-w-md mx-auto mb-16">
                Open to recruitment roles, technical liaison opportunities, and
                collaborations where understanding both sides of the hiring
                process matters.
              </p>
            </motion.div>

            {/* Horizontal line */}
            <div className="w-full h-px bg-muted/20 my-16 mb-24" />

            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-y-14 gap-x-12"
            >
              {methods.map((method, i) => {
                const isRight = i % 2 !== 0;
                return (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.3 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true }}
                    className={`group block ${isRight ? "md:mt-12" : ""}`}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <method.icon
                        size={12}
                        strokeWidth={1.5}
                        className="text-gold"
                      />
                      <span className="font-jetbrains text-[10px] text-muted/70 tracking-[0.25em] uppercase">
                        {method.label}
                      </span>
                    </div>

                    <span className="inline-block font-cormorant text-2xl md:text-[1.75rem] italic text-foreground group-hover:text-gold transition-colors duration-500">
                      {method.value}
                      <span className="block h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                    </span>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}