import { BookOpen } from "lucide-react";
import Card from "../common/Card";

const EmptyState = ({
  title = "Ask a question to get started",
  subtitle = "Your questions will be answered based on uploaded SOPs",
}) => {
  return (
    <Card className="text-center py-8 text-gray-500">
      <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
      <p className="text-lg">{title}</p>
      <p className="text-sm mt-1">{subtitle}</p>
    </Card>
  );
};

export default EmptyState;
