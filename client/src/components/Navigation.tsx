import { useLocation } from "wouter";
import { BookOpen, HelpCircle } from "lucide-react";

export function Navigation() {
  const [location, setLocation] = useLocation();

  const isStudyPage = location === "/";
  const isQuizzesPage = location === "/quizzes";

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">📚</span>
            </div>
            <span className="text-lg font-bold text-gray-900">Estudos</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLocation("/")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isStudyPage
                  ? "bg-green-100 text-green-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Cronograma
            </button>
            <button
              onClick={() => setLocation("/quizzes")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isQuizzesPage
                  ? "bg-green-100 text-green-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Questionários
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
