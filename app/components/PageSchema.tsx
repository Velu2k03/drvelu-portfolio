import { origin, pages, type Route } from "../../lib/site";
import { profile } from "../../lib/portfolio";
export function PageSchema({ path }: { path: Route }) {
  const url = new URL(path, origin).href;
  const { title, description } = pages[path];
  const person = {
    "@type": "Person",
    "@id": origin + "/#velu",
    name: profile.name,
    jobTitle: profile.role,
    url: origin + "/",
    sameAs: [profile.github],
  };
  const article = path === "/resources/ai-design-taste";
  const schema = {
    "@context": "https://schema.org",
    "@type": article
      ? "Article"
      : path === "/about"
        ? "ProfilePage"
        : path === "/"
          ? "WebPage"
          : "CollectionPage",
    name: title,
    url,
    description,
    inLanguage: "en",
    ...(article
      ? {
          headline: title,
          author: person,
          image: origin + "/images/velu-mark.png",
        }
      : path === "/" || path === "/about"
        ? { mainEntity: person }
        : { author: person }),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
