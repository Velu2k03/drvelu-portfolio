"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Terminal,
  Package,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import SpotlightCard from "./bits/SpotlightCard";
import { guideTitle } from "../../lib/designRepos";
import { resources } from "../../lib/resources";
import { CopyText } from "./CopyText";
export function Resources({ standalone = false }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const Heading = standalone ? "h1" : "h2";
  const filtered = resources.filter(
    (r) =>
      (type === "All" || r.kind === type) &&
      [r.title, r.description, r.body, r.label]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="resources">
      <div className="wrap">
        <div className="heading">
          <Heading>Resources</Heading>
          {!standalone && (
            <Link className="plain" href="/resources">
              Full library <ArrowRight />
            </Link>
          )}
        </div>
        <p>
          Check your Shopify store before launch, copy an AI prompt or find
          tools for your next project.
        </p>
        <SpotlightCard
          className="guideFeature"
          spotlightColor="#ed2612"
          intensity={0.12}
          proximity={32}
          flare={false}
        >
          <Link className="plain guideLink" href="/resources/ai-design-taste">
            <Image
              src="/images/design-samples.svg"
              width={112}
              height={91}
              alt=""
              unoptimized
            />
            <span>{guideTitle}</span> <ArrowRight />
          </Link>
        </SpotlightCard>
        <div className="controls">
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search resources"
              placeholder="Search resources"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="filters" role="group" aria-label="Resource type">
            {["All", "Guides", "Prompts", "Toolkits"].map((t) => (
              <button
                key={t}
                aria-pressed={type === t}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <output id="total">
            {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
          </output>
        </div>
        {filtered.map((r) => (
          <details data-kind={r.kind} id={r.id} key={r.id}>
            <summary>
              <span>
                {r.kind === "Guides" ? (
                  <BookOpen aria-hidden />
                ) : r.kind === "Prompts" ? (
                  <Terminal aria-hidden />
                ) : (
                  <Package aria-hidden />
                )}
                {r.label}
              </span>
              {r.title}
              <ChevronDown />
            </summary>
            <div className="reading">
              <p>{r.description}</p>
              <CopyText
                text={r.body}
                label={r.id === "launch" ? "Copy checklist" : "Copy text"}
              >
                {r.href && (
                  <a
                    className="plain"
                    href={r.href}
                    rel="noopener"
                    target="_blank"
                  >
                    {r.kind === "Toolkits" ? "Open toolkit" : "Project code"}{" "}
                    <ArrowUpRight />
                  </a>
                )}
              </CopyText>
            </div>
          </details>
        ))}
        {filtered.length === 0 && (
          <div id="empty">
            No matching resources.{" "}
            <button
              className="plain"
              onClick={() => {
                setQuery("");
                setType("All");
                document
                  .querySelector<HTMLInputElement>(".search input")
                  ?.focus();
              }}
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
