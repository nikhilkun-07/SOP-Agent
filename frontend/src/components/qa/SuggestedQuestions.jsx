// components/qa/SuggestedQuestions.jsx
import {
  Sparkles,
  RefreshCw,
  ChevronRight,
  HelpCircle,
  Loader,
} from "lucide-react";

const SuggestedQuestions = ({
  questions,
  categories,
  selectedCategory,
  onCategoryChange,
  onQuestionClick,
  onRefresh,
  loading,
  totalSOPs = 0,
  cleanSourceName,
}) => {
  const filteredQuestions =
    selectedCategory === "all"
      ? questions
      : questions.filter((q) => q.category === selectedCategory);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <Sparkles className="h-5 w-5 mr-2 text-yellow-500" />
          Suggested Questions
        </h2>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="text-gray-400 hover:text-blue-600 transition-colors"
          title="Refresh suggestions"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {totalSOPs === 0 && (
        <div className="mb-4 p-3 bg-yellow-50 rounded-lg text-sm text-yellow-700">
          No SOPs uploaded yet. Upload documents to get personalized
          suggestions.
        </div>
      )}

      {categories.length > 1 && (
        <div className="mb-4">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "All Categories" : cat}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {loading ? (
          <div className="flex justify-center py-8">
            <Loader className="h-6 w-6 animate-spin text-blue-600" />
          </div>
        ) : filteredQuestions.length > 0 ? (
          filteredQuestions.map((suggestion, index) => (
            <button
              key={suggestion.id || `sugg-${index}`}
              onClick={() => onQuestionClick(suggestion)}
              className="w-full text-left p-3 rounded-lg hover:bg-blue-50 transition-colors group border border-gray-100 hover:border-blue-200"
            >
              <div className="flex items-start space-x-3">
                <span className="text-lg">{suggestion.icon || "📄"}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 group-hover:text-blue-700 line-clamp-2">
                    {suggestion.question}
                  </p>
                  {suggestion.source && cleanSourceName && (
                    <p className="text-xs text-gray-400 mt-1 truncate">
                      Source: {cleanSourceName(suggestion.source)}
                    </p>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 flex-shrink-0 mt-1" />
              </div>
            </button>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <HelpCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No suggestions available</p>
            <p className="text-xs mt-1">
              Upload SOPs to get AI-generated questions
            </p>
          </div>
        )}
      </div>

      {filteredQuestions.length > 5 && (
        <p className="text-xs text-gray-400 text-center mt-3">
          Scroll to see more questions ↓
        </p>
      )}
    </div>
  );
};

export default SuggestedQuestions;
