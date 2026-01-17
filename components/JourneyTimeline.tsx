export default function JourneyTimeline() {
  const timelineEvents = [
    {
      year: "2023 - Present",
      title: "The Founders Arena",
      role: "Founder & Leadership",
      description: "Crafting a future of innovation and empowering entrepreneurs to build organizations, disrupt industries, and create innovative products and services.",
      type: "current",
    },
    {
      year: "2019",
      title: "FinTech Power 50",
      role: "Recognition",
      description: "Recognized as one of the most influential figures in FinTech, celebrating excellence in financial technology innovation.",
      type: "award",
    },
    {
      year: "2018",
      title: "Top 25 Leading Women Entrepreneurs",
      role: "Award",
      description: "Honored by Leading Women Entrepreneurs (LWE) as one of the top 25 women entrepreneurs, recognizing exceptional leadership and entrepreneurial achievement.",
      type: "award",
    },
    {
      year: "2011 - 2022",
      title: "Global Recovery Initiatives Foundation",
      role: "Director, Board of Directors",
      description: "Served for over 10 years as Director on the Board of Directors, dedicated to addressing the unmet needs of those in early recovery from substance use disorders across all ages.",
      type: "volunteer",
    },
    {
      year: "30+ Years",
      title: "Technology & Innovation Leadership",
      role: "Entrepreneur, Advisor, Investor",
      description: "Three decades of experience successfully growing companies from start-up to operational efficiency while consistently driving revenue growth. Specialized in tracking technologies, developing innovative strategies, and navigating the intersection of structured and unstructured data for the greater good.",
      type: "career",
    },
    {
      year: "Career Foundation",
      title: "Early Career & Development",
      role: "Technology Entrepreneur",
      description: "Built expertise in financial technology, data innovation, and strategic business development. Developed a passion for how structured and unstructured data collide for the greater good through innovation and technology.",
      type: "career",
    },
  ];

  const organizations = [
    {
      name: "Women's President Organization",
      description: "Active member, connecting with leading women entrepreneurs and business leaders.",
    },
    {
      name: "The Founders Arena",
      description: "Creating opportunities for founders to connect, learn, and scale their ventures.",
    },
  ];

  return (
    <section className="section relative min-h-screen bg-white pt-20 md:pt-24">
      <div className="grid-background"></div>
      <div className="container relative z-10 max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 text-navy">My Journey</h1>
          <p className="text-xl md:text-2xl text-charcoal/80 max-w-3xl mx-auto">
            Three decades of building, innovating, and empowering the future of finance and technology.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-lilac via-lavender to-lilac"></div>

          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-lilac rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content Card */}
                <div
                  className={`w-full md:w-[45%] ml-16 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="bg-[#fafafa] border border-[#e0e0e0] rounded-lg p-6 hover:border-lilac transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          event.type === "award"
                            ? "bg-lilac/20 text-lilac"
                            : event.type === "volunteer"
                            ? "bg-lavender/30 text-charcoal"
                            : event.type === "current"
                            ? "bg-green-100 text-green-700"
                            : "bg-charcoal/10 text-charcoal"
                        }`}
                      >
                        {event.type === "award"
                          ? "Award"
                          : event.type === "volunteer"
                          ? "Volunteer"
                          : event.type === "current"
                          ? "Current"
                          : "Career"}
                      </span>
                      <span className="text-sm font-semibold text-lilac">{event.year}</span>
                    </div>
                    <h3 className="text-2xl font-serif mb-2 text-navy">{event.title}</h3>
                    <p className="text-sm text-charcoal/70 mb-3">{event.role}</p>
                    <p className="text-charcoal/80 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizations Section */}
        <div className="mt-20 pt-16 border-t border-charcoal/10">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-center text-navy">Organizations & Affiliations</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {organizations.map((org, index) => (
              <div
                key={index}
                className="bg-[#fafafa] border border-[#e0e0e0] rounded-lg p-6 hover:border-lilac transition-all duration-300"
              >
                <h3 className="text-xl font-serif mb-2 text-navy">{org.name}</h3>
                <p className="text-charcoal/80 leading-relaxed">{org.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-charcoal/80 mb-6">
            Interested in learning more about working together?
          </p>
          <a href="/#strategic-inquiry" className="btn-primary">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
