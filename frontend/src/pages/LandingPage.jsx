import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

import FeatureCard from "../components/landing/FeatureCard";
import HowItWorksStep from "../components/landing/HowItWorksStep";
import CTASection from "../components/landing/CTASection";
import Button from "../components/common/Button";

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: "BookOpen",
      title: "Smart SOP Management",
      description:
        "Upload and manage all your SOP documents in one place with intelligent indexing.",
    },
    {
      icon: "Zap",
      title: "Instant Answers",
      description:
        "Get immediate responses to your questions based on your organization's SOPs.",
    },
    {
      icon: "Shield",
      title: "Source Citations",
      description:
        "Every answer comes with exact source references for complete transparency.",
    },
    {
      icon: "Users",
      title: "Role-Based Access",
      description:
        "Admins can manage content while employees can ask questions.",
    },
  ];

  const steps = [
    "Upload your SOP documents",
    "Our AI processes and indexes them",
    "Ask questions in natural language",
    "Get accurate answers with citations",
  ];

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/register");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
              <span className="bg-clip-text text-transparent bg-linear-to-r from-primary-600 to-primary-800">
                OpsMind AI
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform your Standard Operating Procedures into an intelligent,
              searchable knowledge base powered by AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                variant="primary"
                icon={ArrowRight}
                className="text-lg px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors cursor-pointer"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose OpsMind AI?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>

      <div className="bg-primary-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <HowItWorksStep
                key={index}
                step={step}
                index={index}
                isLast={index === steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <CTASection
          title="Ready to Transform Your SOP Management?"
          subtitle="Join organizations that have already digitized their knowledge base with OpsMind AI."
          buttonText={isAuthenticated ? "Go to Dashboard" : "Start Free Trial"}
          onButtonClick={handleGetStarted}
        />
      </div>
    </div>
  );
};

export default LandingPage;
