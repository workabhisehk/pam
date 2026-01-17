import type { Metadata } from "next";
import Header from "@/components/Header";
import JourneyTimeline from "@/components/JourneyTimeline";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Explore Pamela Cytron's career journey across fintech, wealthtech, and financial services innovation.",
  keywords: [
    "Pamela Cytron journey",
    "fintech career",
    "wealthtech leadership",
    "financial services innovation",
    "entrepreneur journey",
    "startup advisor experience",
    "fintech investor experience",
    "strategic partnerships",
    "capital raise consulting",
    "technology entrepreneur",
  ],
};

export default function JourneyPage() {
  return (
    <main className="relative">
      <Header />
      <JourneyTimeline />
      <Footer />
    </main>
  );
}
