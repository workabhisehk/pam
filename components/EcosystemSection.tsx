export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="section bg-[#fafafa] relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-8 text-center break-words">
          <span className="text-lilac-600">The Ecosystem</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-white to-lilac-50/20 p-6 rounded-lg border border-lilac-100 hover:border-lilac-300 hover:shadow-lg hover:shadow-lilac-100/30 transition-all duration-300">
            <h3 className="text-2xl font-serif mb-3 text-lilac-700">Fintech</h3>
            <p className="text-charcoal/80 leading-relaxed">
              Pioneering solutions that challenge traditional banking paradigms while respecting the regulatory frameworks that ensure market stability. From payment innovations to lending platforms, we identify and nurture the technologies that will define the next decade of financial services.
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-lilac-50/20 p-6 rounded-lg border border-lilac-100 hover:border-lilac-300 hover:shadow-lg hover:shadow-lilac-100/30 transition-all duration-300">
            <h3 className="text-2xl font-serif mb-3 text-lilac-700">WealthTech</h3>
            <p className="text-charcoal/80 leading-relaxed">
              Empowering advisors and institutions with tools that democratize wealth management. We focus on platforms that enhance client relationships, streamline operations, and deliver personalized financial experiences at scale.
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-lilac-50/20 p-6 rounded-lg border border-lilac-100 hover:border-lilac-300 hover:shadow-lg hover:shadow-lilac-100/30 transition-all duration-300">
            <h3 className="text-2xl font-serif mb-3 text-lilac-700">Data Innovation</h3>
            <p className="text-charcoal/80 leading-relaxed">
              At the critical intersection of structured and unstructured data, we support ventures that unlock actionable insights. These technologies enable better decision-making, risk assessment, and customer understanding across the financial ecosystem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
