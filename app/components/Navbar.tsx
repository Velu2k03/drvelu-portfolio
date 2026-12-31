"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../../lib/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  ["Work", "/#work"],
  ["Solutions", "/#solutions"],
  ["Projects", "/#projects"],
  ["Resources", "/resources"],
  ["About", "/about"],
  ["Contact", "#contact"],
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const items = links.map(([label, url]) => (
    <Link
      key={label}
      href={url}
      aria-current={
        url === pathname
          ? "page"
          : (url === "/resources" && pathname.startsWith("/resources/")) ||
              (label === "Projects" && pathname === "/projects")
            ? "location"
            : undefined
      }
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  ));
  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link
          className="brand"
          aria-label="Velu Murugan home"
          href="/"
          onClick={() => setOpen(false)}
        >
          <Image src="/icon.svg" width={46} height={46} alt="" priority />
        </Link>
        <nav aria-label="Main navigation">{items}</nav>
        <div className="actions">
          <a
            className="btn primary resume"
            target="_blank"
            rel="noopener"
            href={profile.resume}
          >
            Résumé <ArrowUpRight />
          </a>
          <ThemeToggle />
          <button
            id="menu"
            aria-controls="links"
            aria-label={open ? "Close navigation" : "Open navigation"}
            ref={trigger}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          aria-label="Mobile navigation"
          id="links"
          className={open ? "show" : ""}
        >
          {items}
        </nav>
      </div>
    </header>
  );
}
