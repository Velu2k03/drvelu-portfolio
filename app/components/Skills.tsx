import { skillGroups } from "../../lib/portfolio";
import { ChevronDown } from "lucide-react";
export function Skills({ expanded = false }) {
  const Heading = expanded ? "h2" : "h3";
  return (
    <details id="skills" open={expanded}>
      <summary>
        Skills and tools <ChevronDown />
      </summary>
      {skillGroups.map((group) => (
        <div key={group.title}>
          <Heading className="entryTitle">{group.title}</Heading>
          <p>{group.skills.join(", ")}</p>
        </div>
      ))}
    </details>
  );
}
