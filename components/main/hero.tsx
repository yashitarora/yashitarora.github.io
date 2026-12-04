import { HeroContent } from "@/components/sub/hero-content";
import { MotionToggle, MotionVideo } from "@/components/sub/motion-provider";

export const Hero = () => (
  <section id="about-me" aria-labelledby="hero-title" className="hero-section relative overflow-hidden">
    <div className="portal-layer" aria-hidden="true">
      <MotionVideo className="portal-video" src="/videos/blackhole.webm" />
    </div>
    <div className="site-wrap relative">
      <HeroContent />
      <MotionToggle />
    </div>
  </section>
);
