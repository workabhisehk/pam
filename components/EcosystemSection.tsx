export default function EcosystemSection() {
  const ecosystemCards = [
    {
      title: "Fintech",
      description:
        "Pioneering solutions that challenge traditional banking paradigms while respecting the regulatory frameworks that ensure market stability. From payment innovations to lending platforms, we identify and nurture the technologies that will define the next decade of financial services.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7a2 2 0 012-2h14a2 2 0 012 2v2H3V7z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 11h18v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 15h4" />
        </svg>
      ),
    },
    {
      title: "WealthTech",
      description:
        "Empowering advisors and institutions with tools that democratize wealth management. We focus on platforms that enhance client relationships, streamline operations, and deliver personalized financial experiences at scale.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 20h16" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l4-4 3 3 5-6" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 16h.01M14 12h.01M18 9h.01" />
        </svg>
      ),
    },
    {
      title: "Data Innovation",
      description:
        "At the critical intersection of structured and unstructured data, we support ventures that unlock actionable insights. These technologies enable better decision-making, risk assessment, and customer understanding across the financial ecosystem.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6c0-1.657 3.582-3 8-3s8 1.343 8 3-3.582 3-8 3-8-1.343-8-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6v6c0 1.657 3.582 3 8 3s8-1.343 8-3V6" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12v6c0 1.657 3.582 3 8 3s8-1.343 8-3v-6" />
        </svg>
      ),
    },
  ];

  return (
    <section id="ecosystem" className="section bg-[#fafafa] relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center break-words">
          <span className="text-lilac-600">The Ecosystem</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ecosystemCards.map((card) => (
            <div key={card.title} className="flip-card h-[260px] perspective-1000 w-full">
              <div className="flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-3d">
                <div className="flip-card-front absolute w-full h-full backface-hidden bg-gradient-to-br from-white to-lilac-50/20 rounded-lg border border-lilac-100 p-6 flex flex-col items-center justify-center text-center">
                  <div className="text-lilac-500 mb-4 w-7 h-7 flex-shrink-0">{card.icon}</div>
                  <h3 className="text-2xl font-serif text-lilac-700">{card.title}</h3>
                </div>
                <div className="flip-card-back absolute w-full h-full backface-hidden bg-gradient-to-br from-lilac-50/40 to-white rounded-lg border border-lilac-300 p-6 flex flex-col items-center justify-center rotate-y-180">
                  <p className="text-charcoal/80 leading-relaxed text-center">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
