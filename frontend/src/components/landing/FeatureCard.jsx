import { BookOpen, Zap, Shield, Users } from "lucide-react";
const iconsList = {
  BookOpen: <BookOpen />,
  Zap: <Zap />,
  Shield: <Shield />,
  Users: <Users />,
};
const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="card text-center">
      <div className="flex justify-center mb-4">{iconsList[icon]}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default FeatureCard;
