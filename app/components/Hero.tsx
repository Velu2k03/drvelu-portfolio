import Image from "next/image";
import {
  Store,
  Workflow,
  LayoutDashboard,
  ArrowDown,
  ArrowRight,
} from "lucide-react";
import Magnet from "./bits/Magnet";
import Studio from "./Studio";
import { Featured } from "./Featured";
export default function Hero() {
  return (
    <>
      <div className="journey">
        <Studio />
        <div className="story">
          <section id="intro">
            <div className="storyInner">
              <h1>
                Velu <br />
                Murugan<span>.</span>
              </h1>
              <div className="identity">
                <div className="portrait">
                  <Image
                    priority
                    unoptimized
                    alt="Velu Murugan"
                    width={2048}
                    height={1365}
                    src="/images/velu-casual-transparent.png"
                  />
                </div>
                <p className="role">
                  Shopify Developer <span>&amp;</span>
                  <br /> AI Automation Engineer
                </p>
              </div>
              <p className="promise">
                I build online stores and custom web apps. I automate routine
                tasks so your team has more time for customers.
              </p>
              <div className="actions">
                <Magnet
                  maxOffset={5}
                  padding={18}
                  magnetStrength={8}
                  scale={1.02}
                >
                  <a href="#work" className="btn primary">
                    Explore my work <ArrowDown />
                  </a>
                </Magnet>
                <a href="#contact" className="plain">
                  Get in touch <ArrowRight />
                </a>
              </div>
            </div>
          </section>
          <Featured />
        </div>
      </div>
      <section id="solutions" aria-label="How I can help">
        <div className="wrap services">
          <div>
            <Store />
            <div>
              <h2>Shopify stores</h2>
              <p>
                I build and redesign stores so customers can find products and
                check out on their phones.
              </p>
            </div>
          </div>
          <div>
            <Workflow />
            <div>
              <h2>AI automation</h2>
              <p>
                I turn staff availability into shift schedules and help teams
                find answers in their documents.
              </p>
            </div>
          </div>
          <div>
            <LayoutDashboard />
            <div>
              <h2>Custom apps</h2>
              <p>
                I build tools for everyday work, from tracking expenses to
                preparing audio files for release.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
