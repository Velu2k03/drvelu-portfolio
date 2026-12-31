"use client";
import { useTheme } from "next-themes";
import Silk from "./bits/Silk";
import Waves from "./bits/Waves";
import FloatingLines from "./bits/FloatingLines";

export default function StudioWaves() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  // The preview URLs share the same page, scroll path and camera.
  const variant = new URLSearchParams(window.location.search).get("background");
  const lightTrails = variant === "trails";
  const wire = variant === "wire";
  return (
    <>
      {!wire && (
        <Silk
          color={dark ? "#bd1712" : "#fc2114"}
          lightMode={!dark}
          speed={0.76}
          scale={lightTrails ? 1.45 : 1.12}
          rotation={lightTrails ? -0.36 : 0.53}
          variation={lightTrails ? 4 : 2}
          ripple={0.18}
          wave={1.85}
          depth={0.55}
          sheen={0.8}
          glow={0}
          noiseIntensity={0.32}
          dpr={0.68}
          interactionStrength={0.42}
          clickRipple={false}
          intro={false}
        />
      )}
      {!lightTrails && (
        <Waves
          className={wire ? "wire" : "contours"}
          backgroundColor={
            wire ? (dark ? "#19171b" : "#fffaf8") : "transparent"
          }
          lineColor={wire ? (dark ? "#ff8375" : "#d92312") : "#ffffff"}
          accentColor={wire ? (dark ? "#ffdfda" : "#ff8b7b") : "#ffd9c8"}
          rotation={wire ? 36 : 68}
          lineWidth={wire ? 1.55 : 1.35}
          spacing={wire ? 9 : 13}
          amplitude={wire ? 60 : 56}
          scale={wire ? 0.82 : 1.2}
          twist={wire ? 1.3 : 0.86}
          speed={0.46}
          dpr={1}
          mouseStrength={0.4}
          clickRipple={false}
          intro={false}
        />
      )}
      {(lightTrails || wire) && (
        <FloatingLines
          linesGradient={
            wire && !dark
              ? ["#ce1e0f", "#fa7454", "#9a100b"]
              : ["#ff926d", "#ffffff", "#ffdfda"]
          }
          lightMode={wire && !dark}
          enabledWaves={["middle", "bottom"]}
          lineCount={wire ? [4, 3] : [7, 6]}
          lineDistance={[9, 12]}
          middleWavePosition={{ y: -0.42, rotate: 0.19 }}
          bottomWavePosition={{ y: -0.64, rotate: -0.26 }}
          animationSpeed={0.38}
          amplitude={1.15}
          lineWidth={wire ? 2 : 2.8}
          lineStyle={wire ? "dotted" : "solid"}
          glow={0.4}
          depthOfField={0.12}
          opacity={0.86}
          dpr={0.85}
          parallaxStrength={0.07}
          clickSwirl={false}
          intro={false}
        />
      )}
    </>
  );
}
