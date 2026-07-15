"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Flake = { left: number; size: number; duration: number; delay: number; drift: number; opacity: number; blur: number };

export function Snowfall() {
  const [flakes, setFlakes] = useState<Flake[]>([]);
  useEffect(() => { queueMicrotask(() => setFlakes(Array.from({ length: 44 }, () => ({ left: Math.random() * 100, size: 2 + Math.random() * 7, duration: 10 + Math.random() * 16, delay: Math.random() * -26, drift: -55 + Math.random() * 110, opacity: .15 + Math.random() * .35, blur: Math.random() * 1.2 })))); }, []);
  return <div className="snowfall" aria-hidden="true">{flakes.map((flake, index) => <i key={index} className="snowflake" style={{ left: `${flake.left}%`, width: flake.size, height: flake.size, opacity: flake.opacity, filter: `blur(${flake.blur}px)`, animationDuration: `${flake.duration}s`, animationDelay: `${flake.delay}s`, "--snow-drift": `${flake.drift}px` } as CSSProperties} />)}</div>;
}
