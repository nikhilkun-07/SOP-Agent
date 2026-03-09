import { BookOpen } from "lucide-react";
import Card from "../common/Card";

const SourcesList = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
        Sources
      </h3>
      <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {sources.map((source, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-200 bg-blue-50 p-4 rounded-r-lg"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium text-blue-800">{source.source}</span>
              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                Score: {(source.score * 100).toFixed(1)}%
              </span>
            </div>
            <p className="text-sm text-gray-700">{source.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SourcesList;
