"use client";

import { memo } from "react";
import { DRINKS } from "@/data/content";

function JellyRibbon() {
  const names = DRINKS.map((d) => d.name).join("  ·  ") + "  ·  ";
  return (
    <div className="jelly" aria-hidden>
      <div className="jelly-track">
        <span>{names}</span>
        <span>{names}</span>
      </div>
    </div>
  );
}

export default memo(JellyRibbon);
