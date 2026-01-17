"use client";

import Image from "next/image";

export default function AssociationsSection() {
  // Company logos - based on LinkedIn profile
  const companies = [
    { 
      name: "The Founders Arena", 
      logo: "/logos/the-founders-arena.png",
      url: "https://thefoundersarena.com"
    },
    { 
      name: "Women's President Organization", 
      logo: "/logos/wpo.png"
    },
    { 
      name: "Global Recovery Initiatives Foundation", 
      logo: "/logos/grif.png"
    },
  ];

  return (
    <section id="associations" className="section bg-[#fafafa] relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center break-words">Associations</h2>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center justify-items-center max-w-4xl mx-auto">
            {companies.map((company, index) => (
              <a
                key={index}
                href={company.url || "#"}
                target={company.url ? "_blank" : undefined}
                rel={company.url ? "noopener noreferrer" : undefined}
                className="relative w-full aspect-video bg-white p-6 rounded-lg border border-[#e0e0e0] hover:border-lilac transition-all duration-300 flex items-center justify-center"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<span class="text-charcoal/80 text-center font-medium">${company.name}</span>`;
                    }
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
