"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Waves = dynamic(() => import("./bits/Waves"), { ssr: false });

export default function WaveBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    const update = () => setEnabled(near && !motion.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: "240px" },
    );
    observer.observe(host.current);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <div ref={host} className="waveField" aria-hidden="true">
      {enabled && (
        <Waves
          lineColor="#ed2010"
          accentColor="#ff6543"
          rotation={-0.55}
          lineWidth={1.35}
          spacing={10}
          amplitude={48}
          scale={0.94}
          twist={1.1}
          speed={0.58}
          dpr={1}
          mouseStrength={0.45}
          clickRipple={false}
          intro={false}
        />
      )}
    </div>
  );
}
