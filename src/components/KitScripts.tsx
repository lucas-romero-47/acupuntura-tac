"use client";

import { useEffect } from "react";

/* Carga los scripts del kit (navegación, capa de movimiento, momentos) recién después de que React
   hidrata la página, para que sus cambios en el DOM no choquen con la hidratación. */
const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
];

export function KitScripts() {
  useEffect(() => {
    for (const src of SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
