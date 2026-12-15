"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);

  // Respect "reduce motion": hold the video on its still frame instead of playing it
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <section
      id="top"
      className="relative h-[min(100svh,56.25vw)] min-h-[690px] overflow-hidden bg-black text-white"
    >
      {/* Background film: muted and looping so browsers allow it to autoplay */}
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/projects/the-skylon/corner-dusk.jpg"
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.7)_0%,rgba(0,0,0,.26)_48%,rgba(0,0,0,.18)),linear-gradient(0deg,rgba(0,0,0,.55),transparent_54%)]" />
      {/* Fade into the black stats bar below so there is no hard edge */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col px-6 pb-16 pt-[clamp(150px,21vh,230px)] md:px-16">
        <h1 className="max-w-5xl font-display text-[clamp(44px,6.8vw,110px)] font-normal leading-[0.98]">
          Building the
          <em className="block pl-[0.75em] text-accent-light">future</em>
        </h1>
        <div className="mt-auto flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-lg font-body text-[18px] font-light leading-relaxed text-white/80">
            Four decades of retail, office, industrial and residential developments across Ahmedabad — with the same
            people answering the phone as the ones closing the deal.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href="#projects" className="btn btn-light">
              Explore projects <span>↗</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Book a site visit <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
