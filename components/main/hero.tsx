import { HeroContent } from "@/components/sub/hero-content";
import { MotionVideo } from "@/components/sub/motion-provider";

export const Hero = () => (
  <section id="about-me" aria-labelledby="hero-title" className="relative flex h-full w-full flex-col">
    <MotionVideo className="absolute left-0 top-[-170px] -z-20 h-full w-full rotate-180 object-cover md:top-[-340px]" src="/videos/blackhole.webm" eager />
    <HeroContent />
  </section>
);
