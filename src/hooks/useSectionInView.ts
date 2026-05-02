"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { useActiveSection } from "@/components/providers/ActiveSectionProvider";

export function useSectionInView(sectionId: string) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const { setActiveSection } = useActiveSection();

  useEffect(() => {
    if (isInView) setActiveSection(sectionId);
  }, [isInView, sectionId, setActiveSection]);

  return ref;
}