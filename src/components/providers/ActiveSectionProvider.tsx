"use client";

import { createContext, useContext, useState, ReactNode } from "react";

const ActiveSectionContext = createContext<{
  activeSection: string;
  setActiveSection: (id: string) => void;
} | null>(null);

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState("");
  return (
    <ActiveSectionContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  const context = useContext(ActiveSectionContext);
  if (!context) throw new Error("Error");
  return context;
}