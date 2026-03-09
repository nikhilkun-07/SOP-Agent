import { BookOpen } from "lucide-react";
import Card from "../common/Card";

const AnswerSection = ({ answer }) => {
  if (!answer) return null;

  return (
    <Card className="mb-8">
      <div className="flex items-start space-x-3">
        <BookOpen className="h-6 w-6 text-blue-600 shrink-0 mt-1" />
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Answer</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">{answer}</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AnswerSection;
