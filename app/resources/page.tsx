import { pageMetadata } from "../../lib/site";
import { PageSchema } from "../components/PageSchema";
import { Resources } from "../components/Resources";
export const metadata = pageMetadata("/resources");
export default function Page() {
  return (
    <>
      <PageSchema path="/resources" />
      <Resources standalone />
    </>
  );
}
