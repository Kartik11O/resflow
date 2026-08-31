"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { sectionNavPosition } from "@/lib/responsive";

const sections = [
  { id: "hero", label: "01", name: "Home" },
  { id: "showcase", label: "02", name: "Story" },
  { id: "projects", label: "03", name: "Work" },
  { id: "model-3d", label: "04", name: "Process" },
  { id: "skills", label: "05", name: "Skills" },
  { id: "team", label: "06", name: "Team" },
  { id: "contact", label: "07", name: "Contact" },
];

export function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const updateActive = () => {
      const viewportMid = window.innerHeight * 0.45;
      let closestId = sections[0].id;
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;

        const sectionMid = rect.top + rect.height / 2;
        const distance = Math.abs(sectionMid - viewportMid);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = id;
        }
      }

      setActive(closestId);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className={`${sectionNavPosition} flex-col gap-4`}
      aria-label="Section navigation"
    >
      {sections.map((section) => {
        const isActive = active === section.id;
        return (
          <motion.a
            key={section.id}
            href={`#${section.id}`}
            className="group flex items-center gap-3"
            whileHover={{ x: -6 }}
            animate={{ opacity: isActive ? 1 : 0.45 }}
          >
            <motion.span
              animate={{
                width: isActive ? 32 : 16,
                backgroundColor: isActive ? "#ffffff" : "#52525b",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="h-px"
            />
            <span className="flex flex-col items-end">
              <span
                className={`text-[10px] tracking-[0.25em] transition-colors ${
                  isActive ? "text-white" : "text-zinc-600 group-hover:text-zinc-400"
                }`}
              >
                {section.label}
              </span>
              <motion.span
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  height: isActive ? "auto" : 0,
                }}
                className="overflow-hidden text-[9px] tracking-wider text-zinc-500"
              >
                {section.name}
              </motion.span>
            </span>
          </motion.a>
        );
      })}
    </motion.nav>
  );
}
