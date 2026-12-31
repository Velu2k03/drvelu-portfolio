import { pageMetadata } from "../../lib/site";
import { PageSchema } from "../components/PageSchema";
import { Featured } from "../components/Featured";
import { Projects } from "../components/Projects";
export const metadata = pageMetadata("/projects");
export default function ProjectsPage() {
  return (
    <>
      <PageSchema path="/projects" />
      <Featured standalone />
      <Projects standalone />
    </>
  );
}
