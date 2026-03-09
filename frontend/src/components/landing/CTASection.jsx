import { ArrowRight } from "lucide-react";

const CTASection = ({ title, subtitle, buttonText, onButtonClick }) => {
  return (
    <div className="bg-linear-to-r from-primary-600 to-primary-800 rounded-2xl shadow-xl overflow-hidden">
      <div className="px-6 py-12 md:px-12 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
        <p className="text-primary-100 mb-8 max-w-2xl mx-auto">{subtitle}</p>
        <button
          onClick={onButtonClick}
          className="inline-flex items-center space-x-2 bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <span>{buttonText}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default CTASection;
