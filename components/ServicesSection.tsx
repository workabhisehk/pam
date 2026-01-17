export default function ServicesSection() {
  const services = [
    {
      title: "Capital Raise Consulting",
      description: "Strategic guidance through every stage of fundraising, from seed to Series A and beyond. We help structure deals, identify the right investors, and position your company for success.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: "Pitch Development & Coaching",
      description: "Refine your narrative and presentation with insights from decades of experience. We help you articulate your vision in a way that resonates with investors and customers alike.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      ),
    },
    {
      title: "Start-Up Forensic Accounting",
      description: "Comprehensive financial analysis and accounting expertise to ensure your startup&apos;s financial health and regulatory compliance from the ground up.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 8l-6-6M21 8v6h-6" />
        </svg>
      ),
    },
    {
      title: "New Sector Go-to-Market Strategy",
      description: "Navigate new markets and sectors with confidence. We develop comprehensive GTM strategies that position your company for success in emerging and established markets.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      title: "Advisory Board Development",
      description: "Build high-caliber advisory boards that provide strategic guidance, industry connections, and credibility. We identify and recruit advisors who align with your company&apos;s vision and growth trajectory.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: "Network Connections",
      description: "Leverage our deep network to create meaningful partnerships between established financial institutions and innovative startups. We facilitate connections that drive mutual growth.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="section bg-white relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center break-words">
          <span className="text-lilac-600">Services</span>
        </h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="flip-card h-[260px] md:h-[280px] perspective-1000 w-full"
            >
              <div className="flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-3d">
                {/* Front Face - Icon & Title */}
                <div className="flip-card-front absolute w-full h-full backface-hidden bg-gradient-to-br from-white to-lilac-50/30 rounded-lg border border-lilac-100 p-4 md:p-6 flex flex-col items-center justify-center text-center">
                  <div className="text-lilac-500 mb-3 md:mb-4 w-8 h-8 md:w-8 md:h-8 flex-shrink-0">{service.icon}</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-serif text-lilac-700 break-words px-2">{service.title}</h3>
                </div>
                
                {/* Back Face - Description */}
                <div className="flip-card-back absolute w-full h-full backface-hidden bg-gradient-to-br from-lilac-50/50 to-white rounded-lg border border-lilac-300 p-4 md:p-6 flex flex-col items-center justify-center rotate-y-180 overflow-y-auto">
                  <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed text-center break-words">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
