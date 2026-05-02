"use client";

import { personalInfo } from "@/lib/data";
import { useActiveSection } from "@/components/providers/ActiveSectionProvider";

export default function Sidebar() {
  const { activeSection } = useActiveSection();

  const navItems = [
    { label: "Impact", href: "#impact" },
    { label: "Differentiator", href: "#differentiator" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <aside className="hidden xl:flex sticky top-0 h-screen flex-col px-6 pt-10 pb-12 bg-background border-r border-muted/20">
      {/* Name — stays at the top */}
      <div>
        <a
          href="#"
          className="font-cormorant text-xl italic font-light text-foreground tracking-wide"
        >
          {personalInfo.name}
        </a>
      </div>

      {/* Spacer (controls gap between name and nav) */}
      <div className="h-12" />

      {/* Nav */}
      <nav aria-label="Section navigation">
        <ul className="flex flex-col gap-5">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`group font-dm-sans text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 flex items-center gap-3 ${
                    isActive ? "text-gold" : "text-muted hover:text-foreground"
                  }`}
                >
                  <span
                    className={`h-px transition-all duration-300 ${
                      isActive
                        ? "w-10 bg-gold"
                        : "w-6 bg-muted/60 group-hover:w-8 group-hover:bg-gold/70"
                    }`}
                  />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Resume — stays near bottom */}
      <div className="mt-auto">
        <a
          href={personalInfo.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="font-jetbrains text-[11px] text-gold border border-gold px-3 py-2 tracking-[0.2em] hover:bg-gold hover:text-background transition-all duration-300 inline-block"
        >
          Resume ↗
        </a>
      </div>
    </aside>
  );
}