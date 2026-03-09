import { Loader } from "lucide-react";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  icon: Icon,
}) => {
  const baseClasses =
    "font-medium py-2.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2";

  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    ghost: "text-gray-600 hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${className} disabled:cursor-not-allowed`}
    >
      {loading ? (
        <>
          <Loader className="h-5 w-5 animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="h-5 w-5" />}
          <span>{children}</span>
        </>
      )}
    </button>
  );
};

export default Button;
