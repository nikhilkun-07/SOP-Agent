import { Send, Loader } from "lucide-react";
import Button from "../common/Button";
import Card from "../common/Card";

const QuestionForm = ({ question, setQuestion, onSubmit, loading }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="question"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Your Question
          </label>
          <textarea
            id="question"
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100"
            placeholder="Type your question here..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          disabled={loading || !question.trim()}
          icon={Send}
          className="w-full"
        >
          Ask Question
        </Button>
      </form>
    </Card>
  );
};

export default QuestionForm;
