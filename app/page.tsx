import { pageMetadata } from "../lib/site";
import { PageSchema } from "./components/PageSchema";
import { Projects } from "./components/Projects";
import { Resources } from "./components/Resources";
import { About } from "./components/ExperienceEducation";
import Hero from "./components/Hero";
export const metadata = pageMetadata("/");
export default function Home() {
  return (
    <>
      <PageSchema path="/" />
      <Hero />
      <Projects />
      <Resources />
      <About />
    </>
  );
}
