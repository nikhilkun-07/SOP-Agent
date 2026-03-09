const LoadingSpinner = ({ size = "h-8 w-8", color = "border-blue-600" }) => {
  return (
    <div className="flex justify-center py-8">
      <div
        className={`${size} border-4 ${color} border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default LoadingSpinner;
