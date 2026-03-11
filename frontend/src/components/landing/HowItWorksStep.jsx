const HowItWorksStep = ({ step, index, isLast }) => {
  return (
    <div className="relative">
      <div className="flex items-center justify-center gap-2">
        {!isLast && (
          <div className="hidden md:block  absolute top-6 left-1/2  w-full h-0.5 bg-primary-300 "></div>
        )}
        <div className="w-12 h-12 z-5 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
          {index + 1}
        </div>
      </div>
      <p className="text-center mt-4 text-gray-700 font-medium">{step}</p>
    </div>
  );
};

export default HowItWorksStep;
