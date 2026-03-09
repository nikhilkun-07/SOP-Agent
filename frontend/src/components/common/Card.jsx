const Card = ({ children, className = "", padding = "p-6" }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
