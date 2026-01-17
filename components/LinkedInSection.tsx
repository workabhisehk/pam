export default function LinkedInSection() {
  return (
    <section id="linkedin" className="section bg-[#fafafa] relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center break-words">Latest from LinkedIn</h2>
        <div className="max-w-4xl mx-auto">
          <div className="linkedin-stub">
            <p className="text-lg mb-4">
              LinkedIn post embeds will be integrated here once post URLs are provided.
            </p>
            <p className="text-sm text-charcoal/60">
              Connect with Pamela on LinkedIn to see her latest insights and industry commentary.
            </p>
            <a
              href="https://linkedin.com/in/pamelacytron"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-6"
            >
              View LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
