"use client";

export default function PodcastsSection() {
  const videos = [
    {
      title: "YouTube Video 1",
      videoId: "iUJHAdmVf4Q",
      link: "https://www.youtube.com/watch?v=iUJHAdmVf4Q&pp=ygUNcGFtZWxhIGN5dHJvbtIHCQlPCgGHKiGM7w%3D%3D",
    },
    {
      title: "YouTube Video 2",
      videoId: "jIXhd9zJxDg",
      link: "https://www.youtube.com/watch?v=jIXhd9zJxDg&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
    {
      title: "YouTube Video 3",
      videoId: "wGyrXWQgWsI",
      link: "https://www.youtube.com/watch?v=wGyrXWQgWsI&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
    {
      title: "YouTube Video 4",
      videoId: "U73Bbu_FCr8",
      link: "https://www.youtube.com/watch?v=U73Bbu_FCr8&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
    {
      title: "YouTube Video 5",
      videoId: "G_F4TlyZPKM",
      link: "https://www.youtube.com/watch?v=G_F4TlyZPKM&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
    {
      title: "YouTube Video 6",
      videoId: "WLfsdx4MGNw",
      link: "https://www.youtube.com/watch?v=WLfsdx4MGNw&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
    {
      title: "YouTube Video 7",
      videoId: "ajTdCngfFOM",
      link: "https://www.youtube.com/watch?v=ajTdCngfFOM&pp=ygUNcGFtZWxhIGN5dHJvbg%3D%3D",
    },
  ];

  return (
    <section id="podcasts" className="section bg-[#fafafa] relative">
      <div className="container relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center break-words">Podcasts & Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden border border-[#e0e0e0] hover:border-lilac transition-all duration-300">
              <div className="relative w-full aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif mb-3 text-navy">{video.title}</h3>
                <a
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lilac hover:text-lavender font-semibold text-sm transition-colors inline-flex items-center gap-1"
                >
                  Watch on YouTube
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
