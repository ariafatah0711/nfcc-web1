import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProgramsSection from "@/components/ProgramsSection";
import OrgStructure from "@/components/OrgStructure";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import MouseGlow from "@/components/MouseGlow";
import ScanLine from "@/components/ScanLine";
import ScrollProgress from "@/components/ScrollProgress";

const Index = () => (
  <div className="min-h-screen bg-background relative">
    <MatrixRain />
    <MouseGlow />
    <ScanLine />
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ProgramsSection />
    <OrgStructure />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
