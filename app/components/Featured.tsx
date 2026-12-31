"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand, X, Monitor, Smartphone } from "lucide-react";
const work = [
  {
    title: "Basta Mabango",
    role: "Client store · Shopify design and development",
    url: "https://bastamabango.com/",
    cta: "Visit the store",
    description:
      "I designed and built a Shopify store where shoppers can compare scents, read reviews and add a perfume to their cart without leaving the collection.",
    desktop: "basta-catalog.jpg",
    mobile: "basta-best.jpg",
    alt: "Perfume collection with prices, ratings and cart controls",
  },
  {
    title: "Sellowav",
    role: "My product · Web app",
    url: "https://sellowav.drvelu.com/",
    cta: "Try Sellowav",
    description:
      "I built Sellowav so creators can export their own Suno songs as MP3 or WAV files, or turn a playlist into one continuous mix in their browser.",
    desktop: "sellowav-clean.jpg",
    mobile: "sellowav-small.jpg",
    alt: "Audio export screen for a Suno song or playlist",
  },
];
function Shot({
  item,
  standalone,
}: {
  item: (typeof work)[number];
  standalone: boolean;
}) {
  const Title = standalone ? "h2" : "h3";
  const modal = useRef<HTMLDialogElement>(null);
  const [mobile, setMobile] = useState(false);
  // The thumbnail and viewer share the URL. Mount the full view only on demand.
  const [open, setOpen] = useState(false);
  function preview() {
    setMobile(window.innerWidth < 600);
    setOpen(true);
    modal.current.showModal();
  }
  const desktop = "/images/projects/" + item.desktop,
    phone = "/images/projects/" + item.mobile;
  return (
    <div
      className="client"
      id={item.title === "Sellowav" ? "sellowav" : "basta"}
    >
      {standalone && (
        <button
          className="showcase"
          aria-label={"Preview " + item.title}
          onClick={preview}
        >
          <Image
            unoptimized
            className="catalog"
            src={desktop}
            alt={item.alt}
            width={1400}
            height={950}
          />
          <Image
            className="phone"
            unoptimized
            src={phone}
            alt=""
            width={390}
            height={844}
          />
          <span className="zoom">
            <Expand />
          </span>
        </button>
      )}
      <div className="credit">
        <Title>{item.title}</Title>
        <small>{item.role}</small>
        <p>{item.description}</p>
        <div className="actions">
          <a href={item.url} className="btn" target="_blank" rel="noopener">
            {item.cta} <ArrowUpRight />
          </a>
          <button
            className="plain"
            aria-label={standalone ? undefined : "Preview " + item.title}
            onClick={preview}
          >
            Preview
          </button>
        </div>
      </div>
      <dialog
        ref={modal}
        onClose={() => setOpen(false)}
        aria-label={item.title + " screenshots"}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current.close();
        }}
      >
        <div className="viewer">
          <div className="toolbar">
            <strong>{item.title}</strong>
            <button
              aria-label="Desktop view"
              aria-pressed={!mobile}
              onClick={() => setMobile(false)}
            >
              <Monitor />
            </button>
            <button
              aria-label="Mobile view"
              aria-pressed={mobile}
              onClick={() => setMobile(true)}
            >
              <Smartphone />
            </button>
            <button
              aria-label="Close preview"
              onClick={() => modal.current.close()}
            >
              <X />
            </button>
          </div>
          {open && (
            <Image
              loading="eager"
              unoptimized
              src={mobile ? phone : desktop}
              width={mobile ? 390 : 1400}
              height={mobile ? 844 : 950}
              alt={item.alt}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
export function Featured({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="work">
      <div className="wrap">
        <Heading>Featured work</Heading>
        {work.map((item) => (
          <Shot standalone={standalone} key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
