import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, FileText, Sparkles, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";
import { useAuth } from "../contexts/AuthContext";

import Header from "../components/common/Header";
import Button from "../components/common/Button";
import LoadingSpinner from "../components/common/LoadingSpinner";
import QuestionForm from "../components/qa/QuestionForm";
import AnswerSection from "../components/qa/AnswerSection";
import SourcesList from "../components/qa/SourcesList";
import SuggestedQuestions from "../components/qa/SuggestedQuestions";
import EmptyState from "../components/qa/EmptyState";
import NoResults from "../components/qa/NoResults";

const UserDashboard = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sopStats, setSopStats] = useState({
    totalSOPs: 0,
    totalChunks: 0,
    recentSOPs: [],
  });
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const cleanAnswerText = (text) => {
    if (!text) return text;

    let cleaned = text
      .replace(/\(Source: [^)]+\.pdf\)/gi, "")
      .replace(/\(Source: [^)]+\)/gi, "")
      .replace(/\[Source: [^\]]+\]/gi, "")
      .replace(/\([^)]+\.pdf\)/gi, "")
      .replace(/Source: [^.\s]+\.pdf/gi, "")
      .replace(/Source:\s*[^.\s]+/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    cleaned = cleaned.replace(/:\s*$/, "");

    return cleaned;
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchSuggestions();
      fetchSOPStats();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/register");
    }
  }, [isAuthenticated, navigate]);

  const fetchSuggestions = async () => {
    try {
      setSuggestionsLoading(true);
      const { data } = await API.get("/suggestions/questions");

      setSuggestedQuestions(data.questions || []);
      setCategories(["all", ...(data.categories || [])]);

      if (data.questions?.length === 0) {
        toast.info(data.message || "No suggestions available yet");
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      toast.error("Failed to load suggestions");
    } finally {
      setSuggestionsLoading(false);
    }
  };

  const fetchSOPStats = async () => {
    try {
      const { data } = await API.get("/suggestions/stats");
      setSopStats(data);
    } catch (error) {
      console.error("Error fetching SOP stats:", error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      toast.error("Please enter a question");
      return;
    }

    setLoading(true);
    setAnswer("");
    setSources([]);
    setHasSearched(true);

    try {
      const { data } = await API.post("/query", { question });

      const cleanedAnswer = cleanAnswerText(data.answer);

      setAnswer(cleanedAnswer);
      setSources(data.sources || []);

      if (data.sources?.length === 0) {
        toast.info("No relevant documents found for your question");
      }
    } catch (error) {
      console.error("Query error:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to get answer";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuestion(suggestion.question);
  };

  const refreshSuggestions = () => {
    fetchSuggestions();
    toast.success("Refreshed suggested questions");
  };

  const clearChat = () => {
    setQuestion("");
    setAnswer("");
    setSources([]);
    setHasSearched(false);
  };

  // const filteredQuestions =
  //   selectedCategory === "all"
  //     ? suggestedQuestions
  //     : suggestedQuestions.filter((q) => q.category === selectedCategory);

  const cleanSourceName = (sourcePath) => {
    if (!sourcePath) return sourcePath;
    return sourcePath.split("/").pop();
  };

  if (!isAuthenticated) {
    return null;
  }

  const headerRightContent = (
    <>
      {sopStats.totalSOPs > 0 && (
        <div className="hidden md:flex items-center space-x-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
          <FileText className="h-4 w-4" />
          <span>{sopStats.totalSOPs} SOPs</span>
        </div>
      )}
      {(answer || sources.length > 0) && (
        <Button variant="ghost" onClick={clearChat} className="text-sm">
          New Question
        </Button>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title={`Welcome, ${user?.name || "User"}!`}
        subtitle="Ask anything about your organization's SOPs"
        user={user}
        onLogout={handleLogout}
        rightContent={headerRightContent}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <QuestionForm
              question={question}
              setQuestion={setQuestion}
              onSubmit={handleSubmit}
              loading={loading}
            />

            <AnswerSection answer={answer} />

            <SourcesList sources={sources} cleanSourceName={cleanSourceName} />

            {!loading && hasSearched && !answer && sources.length === 0 && (
              <NoResults message="No results found. Try rephrasing your question or check if SOPs have been uploaded." />
            )}

            {!loading && !hasSearched && !answer && !question && (
              <EmptyState
                title="Ask a question to get started"
                subtitle="Your questions will be answered based on uploaded SOPs"
              />
            )}
          </div>

          <div className="lg:w-1/3">
            <SuggestedQuestions
              questions={suggestedQuestions}
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onQuestionClick={handleSuggestionClick}
              onRefresh={refreshSuggestions}
              loading={suggestionsLoading}
              totalSOPs={sopStats.totalSOPs}
              cleanSourceName={cleanSourceName}
            />
          </div>
        </div>
      </div>

      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e0;
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}
      </style>
    </div>
  );
};

export default UserDashboard;
