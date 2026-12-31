import { education, experience, profile } from "../../lib/portfolio";
import { Skills } from "./Skills";
import { ResumeShowcase } from "./ResumeShowcase";
import Image from "next/image";
import { Briefcase, GraduationCap, ChevronDown } from "lucide-react";
export function About({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  const Item = standalone ? "h2" : "h3";
  return (
    <section id="about">
      <div className="wrap">
        <div className="split">
          <div>
            <Heading>{standalone ? "About Velu Murugan" : "About me"}</Heading>
            <Image
              src="/images/velu-formal-portrait.jpg"
              className="aboutPortrait"
              alt="Velu Murugan"
              width={210}
              height={245}
              unoptimized
            />
            <p>
              {profile.location}
              <br />
              {profile.availability}
            </p>
          </div>
          <div>
            <p>
              I’m a Shopify developer and AI automation engineer. Before I built
              stores and apps, I studied biology and taught science, math and
              English in Cabuyao.
            </p>
            <p>
              When we work together, I’ll ask you to walk me through a real
              order or a task you repeat every week. That helps me see where
              customers get stuck or where your team loses time.
            </p>
            <ResumeShowcase />
          </div>
        </div>
        <div className="background">
          <details id="experience" open={standalone}>
            <summary>
              Experience and education <ChevronDown />
            </summary>
            {[...experience, ...education].map((item, index) => (
              <div key={item.title}>
                <Item className="entryTitle">
                  {index < experience.length ? (
                    <Briefcase aria-hidden />
                  ) : (
                    <GraduationCap aria-hidden />
                  )}
                  {item.title}
                </Item>
                <small>
                  {item.org} · {item.period}
                </small>
                <p>{item.description}</p>
              </div>
            ))}
          </details>
          <Skills expanded={standalone} />
        </div>
      </div>
    </section>
  );
}
