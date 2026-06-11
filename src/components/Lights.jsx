"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const LightsContext = createContext(null);

/** Global mood switch: "night" = lamps lit, "day" = daylight. */
export function LightsProvider({ children }) {
  const [mood, setMood] = useState("night");

  useEffect(() => {
    document.documentElement.dataset.mood = mood;
  }, [mood]);

  const toggle = useCallback(
    () => setMood((m) => (m === "night" ? "day" : "night")),
    []
  );

  return (
    <LightsContext.Provider value={{ mood, night: mood === "night", toggle }}>
      {children}
    </LightsContext.Provider>
  );
}

export function useLights() {
  const ctx = useContext(LightsContext);
  if (!ctx) throw new Error("useLights outside LightsProvider");
  return ctx;
}
