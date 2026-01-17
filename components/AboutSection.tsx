export default function AboutSection() {
  return (
    <section id="about" className="section bg-white relative">
      <div className="grid-background"></div>
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-8 break-words">About Pam</h2>
          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-charcoal/90 break-words">
            <p>
              An award-winning technology entrepreneur, advisor, and investor. With more than 30 years of experience, I have successfully grown companies from start-up to operational efficiency while consistently driving revenue growth. My unique expertise and vision come from tracking technologies and developing innovative strategies to meet the industry&apos;s demands.
            </p>
            <p>
              A passion and purpose on how structured and unstructured data collide for the greater good through innovation and technology.
            </p>
            
            {/* Awards & Honors */}
            <div className="mt-6 pt-6 border-t border-lilac-200/30 bg-lilac-50/30 rounded-lg p-5">
              <h3 className="text-xl font-serif mb-4 text-lilac-600">Awards & Recognition</h3>
              <ul className="space-y-2 text-base">
                <li className="flex items-start gap-3">
                  <span className="text-lilac mt-1">•</span>
                  <span><strong>FinTech Power 50</strong> — January 2019</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lilac mt-1">•</span>
                  <span><strong>Top 25 Leading Women Entrepreneurs</strong> (LWE) — November 2018</span>
                </li>
              </ul>
            </div>

            {/* Organizations */}
            <div className="mt-6 bg-lavender-50/40 rounded-lg p-6">
              <h3 className="text-xl font-serif mb-4 text-lilac-600">Organizations</h3>
              <ul className="space-y-2 text-base">
                <li className="flex items-start gap-3">
                  <span className="text-lilac mt-1">•</span>
                  <span><strong>Women&apos;s President Organization</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lilac mt-1">•</span>
                  <span><strong>Global Recovery Initiatives Foundation</strong> — Director, Board of Directors (2011-2022)</span>
                </li>
              </ul>
            </div>

            <p className="text-xl sm:text-2xl font-serif text-lilac mt-6 text-center sm:text-left">Experience • Passion • Energy</p>
          </div>
        </div>
      </div>
    </section>
  );
}
