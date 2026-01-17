import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EcosystemSection from "@/components/EcosystemSection";
import ServicesSection from "@/components/ServicesSection";
import PodcastsSection from "@/components/PodcastsSection";
import GallerySection from "@/components/GallerySection";
import AssociationsSection from "@/components/AssociationsSection";
import ConnectorsHubSection from "@/components/ConnectorsHubSection";
import LinkedInSection from "@/components/LinkedInSection";
import StrategicInquirySection from "@/components/StrategicInquirySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <HeroSection />
      <AboutSection />
      <AssociationsSection />
      <EcosystemSection />
      <ServicesSection />
      <PodcastsSection />
      <GallerySection />
      <ConnectorsHubSection />
      <LinkedInSection />
      <StrategicInquirySection />
      <Footer />
    </main>
  );
}
