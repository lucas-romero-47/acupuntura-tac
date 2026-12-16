"use client";

import { useEffect } from "react";

export function MomentLoader() {
  useEffect(() => {
    const id = "moments-script";
    if (document.getElementById(id)) return;
    const script = document.createElement("script");
    script.id = id;
    script.type = "module";
    script.src = "/assets/moments/moments.js";
    document.body.appendChild(script);
  }, []);
  return null;
}
