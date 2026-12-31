import { pageMetadata } from "../../lib/site";
import { PageSchema } from "../components/PageSchema";
import { About } from "../components/ExperienceEducation";
export const metadata = pageMetadata("/about");
export default function Page() {
  return (
    <>
      <PageSchema path="/about" />
      <About standalone />
    </>
  );
}
