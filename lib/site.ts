import type { Metadata } from "next";
import { profile } from "./portfolio";
import { guideTitle } from "./designRepos";

export const origin = "https://drvelu.com";
export const pages = {
  "/": {
    title: profile.name + " | " + profile.role,
    description:
      "Velu Murugan builds Shopify stores, custom web apps and AI automations. See a live store, try interactive demos or get in touch about a project or role.",
  },
  "/about": {
    title: "About Velu Murugan | Shopify, AI and Automation",
    description:
      "Meet Velu Murugan, a Shopify developer and AI automation engineer based in Laguna, Philippines. See his experience, education, skills and résumé.",
  },
  "/projects": {
    title: "Shopify, Web App and AI Projects | Velu Murugan",
    description:
      "Explore the Basta Mabango Shopify store and Sellowav web app. Try four interactive demos for planning shifts, tracking expenses and more.",
  },
  "/resources": {
    title: "Shopify and AI Automation Resources | Velu Murugan",
    description:
      "Use a Shopify launch checklist, copy practical AI prompts and browse design tools and automation guides from Velu Murugan’s project library.",
  },
  "/resources/ai-design-taste": {
    title: guideTitle,
    description:
      "Search 19 GitHub repositories for UI, motion, textures and 3D. Compare licences and copy a design prompt to choose the right tools for your project.",
  },
};
export type Route = keyof typeof pages;
export function pageMetadata(path: Route): Metadata {
  const { title, description } = pages[path];
  const url = new URL(path, origin).href;
  const image = {
    url: origin + "/images/velu-mark.png",
    alt: "Velu Murugan’s red V and stethoscope",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: profile.name,
      type: path === "/resources/ai-design-taste" ? "article" : "website",
      images: [image],
    },
    twitter: { card: "summary", title, description, images: [image] },
  };
}
