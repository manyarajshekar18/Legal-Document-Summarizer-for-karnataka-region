import HeroSection from "../components/dashboard/HeroSection";
import WorkflowSection from "../components/dashboard/WorkflowSection";
import FeaturesSection from "../components/dashboard/FeaturesSection";
import WhyChooseSection from "../components/dashboard/WhyChooseSection";
import UploadCTA from "../components/dashboard/UploadCTA";

function Dashboard() {
  return (
    <div className="container-fluid py-4">

      {/* Hero */}
      <HeroSection />

      {/* How It Works */}
      <WorkflowSection />

      {/* AI Features */}
      <FeaturesSection />

      {/* Why Choose Us */}
      <WhyChooseSection />

      {/* Upload CTA */}
      <UploadCTA />

    </div>
  );
}

export default Dashboard;