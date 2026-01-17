"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="section relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24 pb-8 md:pb-12">
      <div className="grid-background"></div>
      <div className="container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left w-full">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif mb-4 text-balance break-words">
              <span className="whitespace-nowrap">Connecting</span> the Future of Finance
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-charcoal/80 mb-6 max-w-3xl lg:max-w-none mx-auto lg:mx-0 text-balance break-words">
              Bridging the gap between Banks, Startups, and the visionaries who lead them.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center lg:items-start w-full">
              <a href="#strategic-inquiry" className="btn-primary">
                Contact Me
              </a>
              <a href="#about" className="btn-secondary">
                Learn More
              </a>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative w-full aspect-[4/5] max-w-sm sm:max-w-md mx-auto lg:max-w-none lg:mx-0 mt-8 lg:mt-0">
            <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/fearless-pam.jpeg"
                alt="Pamela Cytron - Global investor and strategic super-connector in Fintech and WealthTech"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "data:image/svg+xml,%3Csvg width='600' height='750' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='heroGrad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23C77DFF;stop-opacity:0.2' /%3E%3Cstop offset='100%25' style='stop-color:%232F2F2F;stop-opacity:0.3' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23heroGrad)'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial, sans-serif' font-size='24' fill='%232F2F2F' text-anchor='middle' dominant-baseline='middle' opacity='0.4'%3EPamela Cytron%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-lilac-200/30 via-lilac-300/20 to-lavender-200/30 rounded-lg -z-10 transform rotate-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
