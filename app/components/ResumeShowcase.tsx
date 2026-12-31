import { Download, ArrowUpRight } from "lucide-react";
import { profile } from "../../lib/portfolio";
export function ResumeShowcase() {
  return (
    <div id="resume" className="actions">
      <a className="btn primary" href={profile.resume} download>
        <Download />
        Download resume
      </a>
      <a className="plain" href={profile.loom} target="_blank" rel="noopener">
        Watch my introduction <ArrowUpRight />
      </a>
    </div>
  );
}
