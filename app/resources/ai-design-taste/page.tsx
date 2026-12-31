import { pageMetadata } from "../../../lib/site";
import { PageSchema } from "../../components/PageSchema";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { guideTitle } from "../../../lib/designRepos";
import Library from "./Library";
import "./guide.css";

export const metadata = pageMetadata("/resources/ai-design-taste");
export default function Guide() {
  return (
    <div className="wrap taste">
      <PageSchema path="/resources/ai-design-taste" />
      <Link href="/resources" className="plain">
        <ArrowLeft /> Resources
      </Link>
      <div className="guideIntro">
        <div>
          <h1>{guideTitle}</h1>
          <p className="lead">
            AI builds the same website again and again. When a page feels
            familiar, I look at its layout, controls, motion and texture. These
            projects cover all four and give you a starting point for 3D worlds.
          </p>
        </div>
        <Image
          width={420}
          height={342}
          src="/images/design-samples.svg"
          alt="Layered design samples of typography, color and motion"
          unoptimized
        />
      </div>
      <Library />
      <section className="take">
        <h2>My take</h2>
        <p>
          I’d start with <strong>Impeccable</strong> to check what a visitor
          notices first. If the main action gets lost, I’d fix the layout before
          adding anything else.
        </p>
        <p>
          For search and filters, I’d use <strong>shadcn/ui</strong> so people
          can use the controls with a keyboard. Then I’d reach for{" "}
          <strong>Motion</strong> when a small transition makes it easier to
          follow what changed.
        </p>
      </section>
    </div>
  );
}
