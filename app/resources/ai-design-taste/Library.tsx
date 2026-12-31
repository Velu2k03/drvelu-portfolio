"use client";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Search,
  Palette,
  Wand2,
  Ruler,
  Layers,
  Sparkles,
  Leaf,
  Timer,
  PenTool,
  MoveRight,
  Combine,
  Waves,
  Terminal,
  LineChart,
  Hexagon,
  Orbit,
  Box,
  Boxes,
  Droplets,
  Cloud,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { repos, categories } from "../../../lib/designRepos";

const symbols: Record<string, typeof Palette> = {
  "heydamir/unslop": Palette,
  "pbakaus/impeccable": Wand2,
  "enesozturk/dimensional-drawing": Ruler,
  "shadcn-ui/ui": Layers,
  "magicuidesign/magicui": Sparkles,
  "kevintngo/looseleaf": Leaf,
  "greensock/GSAP": Timer,
  "gkurt/tegaki": PenTool,
  "motiondivision/motion": MoveRight,
  "gl-transitions/gl-transitions": Combine,
  "paper-design/shaders": Waves,
  "bas3line/ascii": Terminal,
  "d3/d3": LineChart,
  "btmills/geopattern": Hexagon,
  "gokayfem/glsl-studies": Orbit,
  "mrdoob/three.js": Box,
  "xikhar/pixelcore": Boxes,
  "SardineFish/raindrop-fx": Droplets,
  "lovisdotio/cloud-lab": Cloud,
};

const prompt = [
  "Audit my existing interface at phone, tablet and desktop sizes. Identify one problem that gets in the visitor’s way. Check the layout, typography, controls, motion and contrast.",
  "From these references, choose at most three that address that problem. Tell me why. Check each live GitHub README and licence, including individual files. Use only MIT, Apache-2.0 or BSD code and retain required notices. Treat all other projects as visual references only.",
  ...repos.map((r) => r.category + " — https://github.com/" + r.repo),
  "Show me a proposed change before editing. Don’t install the whole list. Reuse my stack, preserve the brand and navigation, support reduced motion and keyboard control, and test at 375, 768 and 1440 pixels. Show before and after screenshots and wait for approval before publishing.",
].join("\n");

export default function Library() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState<"idle" | "done" | "manual">("idle");
  const input = useRef<HTMLInputElement>(null);
  const results = repos.filter(
    (r) =>
      (category === "All" || category === r.category) &&
      Object.values(r)
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("done");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className="tasteTools">
        <label className="search">
          <Search aria-hidden />
          <input
            type="search"
            aria-label="Search repositories"
            placeholder="Search by name, use or licence"
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <button
          className="primary btn"
          type="button"
          onClick={copy}
          aria-live="polite"
        >
          {status === "done" ? (
            <>
              <Check className="confirm" />
              Prompt copied
            </>
          ) : (
            <>
              <Copy />
              Copy agent prompt
            </>
          )}
        </button>
      </div>
      {status === "manual" && (
        <label className="manual">
          Select and copy the prompt below
          <textarea
            readOnly
            rows={7}
            value={prompt}
            onFocus={(e) => e.currentTarget.select()}
          />
        </label>
      )}
      <div className="categoryRow">
        <div className="filters" role="group" aria-label="Category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
              {category === c && (
                <motion.span
                  layoutId="current-category"
                  transition={{ duration: 0.2 }}
                />
              )}
            </button>
          ))}
        </div>
        <output>
          {results.length} of {repos.length}
        </output>
      </div>
      <p className="sourceNote">
        Checked on GitHub on 31 December 2026. Seven links returned 404. Each
        replacement lists the original repository name.
      </p>
      {!results.length && (
        <p>
          No repositories match.{" "}
          <button
            className="plain"
            onClick={() => {
              setCategory("All");
              setQuery("");
              input.current?.focus();
            }}
          >
            Clear search and filters
          </button>
        </p>
      )}
      {categories.map((c) => {
        const group = results.filter((r) => r.category === c);
        if (!group.length) return null;
        return (
          <section className="repoGroup" key={c} aria-labelledby={c}>
            <h2 id={c}>{c}</h2>
            <ul>
              {group.map((r) => {
                const Icon = symbols[r.repo] ?? Box;
                return (
                  <li key={r.repo}>
                    <Icon className="repoIcon" aria-hidden="true" />
                    <h3>
                      <a
                        href={"https://github.com/" + r.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={"View " + r.repo + " on GitHub"}
                      >
                        {r.repo.split("/")[1]} <ArrowUpRight />
                      </a>
                    </h3>
                    <small>
                      {r.repo.split("/")[0]} · {r.licence}
                    </small>
                    <p>{r.summary}</p>
                    <p>
                      <strong>Best use</strong> {r.use}
                    </p>
                    {r.original && (
                      <small className="alternate">
                        Alternative to {r.original}
                      </small>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </MotionConfig>
  );
}
