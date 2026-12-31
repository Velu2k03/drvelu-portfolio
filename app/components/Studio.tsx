"use client";
import { useEffect, useRef, useState } from "react";
import type { startStudio } from "../../lib/studio";
import Image from "next/image";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
const StudioWaves = dynamic(() => import("./StudioWaves"), { ssr: false });
const stops = ["Studio", "Basta Mabango", "Sellowav"];
export default function Studio() {
  const { setTheme } = useTheme();
  const themeSwitch = useRef(setTheme);
  themeSwitch.current = setTheme;
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof startStudio> | null>(null);
  const [mode, setMode] = useState("loading");
  const [chapter, setChapter] = useState(0);
  const [still, setStill] = useState(true);
  useEffect(() => {
    let live = true;
    let fallbackMode = false;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setStill(motion.matches);
    preference();
    motion.addEventListener("change", preference);
    const journey = canvas.current.closest<HTMLElement>(".journey");
    function position(side: number, cameraAt: number = at) {
      journey.style.setProperty("--left", side.toFixed(4));
      setPresence(cameraAt);
    }
    const panels = Array.from(
      document.querySelectorAll<HTMLElement>(".story #intro, .story .client"),
    );
    let at = 0,
      current = 0;
    const compact = matchMedia("(max-width: 760px)");
    function setPresence(cameraAt: number) {
      panels.forEach((panel, i) => {
        // Keep text clear of the moving canvas even on fast scroll reversals.
        const distance = Math.max(Math.abs(cameraAt - i), Math.abs(at - i));
        const t = Math.max(0, Math.min(1, (0.44 - distance) / 0.22));
        const opacity = compact.matches
          ? 1
          : motion.matches
            ? Number(i === Math.round(at))
            : t * t * (3 - 2 * t);
        panel.style.setProperty("--presence", opacity.toFixed(3));
        panel.toggleAttribute("data-crossing", opacity === 0);
      });
    }
    function measure() {
      const first = panels[0].getBoundingClientRect();
      const second = panels[1].getBoundingClientRect();
      const third = panels[2].getBoundingClientRect();
      const anchor = compact.matches
        ? canvas.current.closest(".stage").getBoundingClientRect().height
        : 0;
      const location = (rect: DOMRect) => rect.top + rect.height * 0.5;
      const view = (window.innerHeight + anchor) / 2;
      at =
        location(second) > view
          ? (view - location(first)) / (location(second) - location(first))
          : 1 +
            (view - location(second)) / (location(third) - location(second));
      at = Math.min(2, Math.max(0, at));
      const n = Math.round(at);
      if (!engine.current || fallbackMode) position(n === 1 ? 1 : 0, at);
      else engine.current.wake();
      if (current !== n) {
        current = n;
        setChapter(n);
        engine.current?.rotate(0);
      }
    }
    const revealFocused = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (
        !target.matches(":focus-visible") ||
        matchMedia("(max-width: 760px)").matches
      )
        return;
      const index = panels.findIndex((panel) => panel.contains(target));
      if (index >= 0 && Math.abs(at - index) > 0.22)
        panels[index].scrollIntoView({ block: "center", behavior: "instant" });
    };
    journey.addEventListener("focusin", revealFocused);
    motion.addEventListener("change", measure);
    measure();
    const watch = new ResizeObserver(() => {
      measure();
      engine.current?.wake();
    });
    panels.forEach((panel) => watch.observe(panel));
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    const fallback = () => {
      fallbackMode = true;
      if (live) {
        measure();
        setMode("fallback");
      }
    };
    import("../../lib/studio")
      .then(({ startStudio }) => {
        if (!live) return;
        engine.current = startStudio(
          canvas.current,
          () => at,
          position,
          () => {
            if (live) setMode("ready");
          },
          fallback,
          () => {
            const id = ["work", "sellowav", "intro"][current];
            document.getElementById(id)?.scrollIntoView();
          },
          () =>
            themeSwitch.current(
              document.documentElement.dataset.theme === "dark"
                ? "light"
                : "dark",
            ),
        );
      })
      .catch((error) => {
        console.warn("3D studio unavailable", error);
        fallback();
      });
    return () => {
      live = false;
      journey.removeEventListener("focusin", revealFocused);
      motion.removeEventListener("change", measure);
      motion.removeEventListener("change", preference);
      watch.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <div className="ribbon">
          {mode === "ready" && !still && <StudioWaves />}
        </div>
      </div>
      <div className="stage" data-state={mode} data-chapter={stops[chapter]}>
        <div className="viewport">
          {mode !== "ready" && (
            <Image
              unoptimized
              priority
              className="poster"
              width={1000}
              height={900}
              alt={
                chapter === 0
                  ? "Velu’s workstation"
                  : stops[chapter] + " preview"
              }
              src={
                chapter === 0
                  ? "/images/studio.png"
                  : chapter === 1
                    ? "/images/projects/basta-catalog.jpg"
                    : "/images/projects/sellowav-clean.jpg"
              }
            />
          )}
          <canvas
            ref={canvas}
            id="studio"
            tabIndex={mode === "ready" ? 0 : -1}
            aria-label={
              stops[chapter] +
              ". 3D studio. Drag or use arrow keys to rotate. Press Enter for the next view or Home to reset."
            }
            aria-keyshortcuts="ArrowLeft ArrowRight Home Enter"
          />
        </div>
      </div>
    </>
  );
}
