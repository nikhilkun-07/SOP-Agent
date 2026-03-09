import { AlertCircle } from "lucide-react";

const NoResults = ({
  message = "No results found. Try rephrasing your question or check if SOPs have been uploaded.",
}) => {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
      <div className="flex">
        <AlertCircle className="h-5 w-5 text-yellow-400" />
        <div className="ml-3">
          <p className="text-sm text-yellow-700">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default NoResults;
