import { useState, useEffect } from "react";
import { quizzes, calculateScore, QuizAttempt } from "@/lib/quizData";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

export default function Quizzes() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  // Load attempts from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("quizAttempts");
    if (saved) {
      try {
        setAttempts(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load attempts:", e);
      }
    }
  }, []);

  // Save attempts to localStorage
  useEffect(() => {
    localStorage.setItem("quizAttempts", JSON.stringify(attempts));
  }, [attempts]);

  const selectedQuiz = quizzes.find((q) => q.id === selectedSubject);
  const currentQuestion = selectedQuiz?.questions[currentQuestionIndex];

  const handleSelectAnswer = (optionId: string) => {
    if (currentQuestion) {
      setAnswers({
        ...answers,
        [currentQuestion.id]: optionId,
      });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < (selectedQuiz?.questions.length ?? 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleFinish = () => {
    if (selectedQuiz && selectedSubject) {
      const finalScore = calculateScore(selectedQuiz.questions, answers);
      setScore(finalScore);
      setShowResults(true);

      // Save attempt
      const newAttempt: QuizAttempt = {
        id: `${selectedSubject}-${Date.now()}`,
        subjectId: selectedSubject,
        date: new Date().toLocaleDateString("pt-BR"),
        score: finalScore,
        totalQuestions: selectedQuiz.questions.length,
        answers,
      };
      setAttempts([...attempts, newAttempt]);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  const handleSelectSubject = (subjectId: string | null) => {
    setSelectedSubject(subjectId);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  // Subject Selection View
  if (!selectedSubject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Questionários</h1>
            <p className="text-gray-600 mt-2">
              Teste seus conhecimentos com quizzes interativos por disciplina
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quizzes.map((quiz) => {
              const subjectAttempts = attempts.filter(
                (a) => a.subjectId === quiz.id
              );
              const bestScore =
                subjectAttempts.length > 0
                  ? Math.max(...subjectAttempts.map((a) => a.score))
                  : null;

              return (
                <Card
                  key={quiz.id}
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleSelectSubject(quiz.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {quiz.icon} {quiz.subjectName}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {quiz.questions.length} questões
                      </p>
                    </div>
                  </div>

                  {bestScore !== null && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-sm text-gray-700">
                        Melhor pontuação:{" "}
                        <span className="font-bold text-green-600">
                          {bestScore}%
                        </span>
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {subjectAttempts.length} tentativa
                        {subjectAttempts.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  )}

                  <Button className="w-full mt-4 bg-green-500 hover:bg-green-600">
                    Iniciar Quiz
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Quiz View
  if (!showResults && selectedQuiz && currentQuestion) {
    const progressPercentage = ((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100;
    const selectedAnswer = answers[currentQuestion.id];

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container py-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => setSelectedSubject(null)}
              className="text-green-600 hover:text-green-700 font-medium mb-4"
            >
              ← Voltar
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {selectedQuiz.icon} {selectedQuiz.subjectName}
            </h1>
            <p className="text-gray-600 mt-2">
              Questão {currentQuestionIndex + 1} de {selectedQuiz.questions.length}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <Progress value={progressPercentage} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelectAnswer(option.id)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswer === option.id
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswer === option.id
                          ? "border-green-500 bg-green-500"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedAnswer === option.id && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-900 font-medium">
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              variant="outline"
              className="flex-1"
            >
              ← Anterior
            </Button>
            {currentQuestionIndex === selectedQuiz.questions.length - 1 ? (
              <Button
                onClick={handleFinish}
                disabled={Object.keys(answers).length !== selectedQuiz.questions.length}
                className="flex-1 bg-green-500 hover:bg-green-600"
              >
                Finalizar Quiz
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!selectedAnswer}
                className="flex-1 bg-green-500 hover:bg-green-600"
              >
                Próxima →
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Results View
  if (showResults && selectedQuiz) {
    const correctAnswers = selectedQuiz.questions.filter((q) => {
      const selectedOptionId = answers[q.id];
      const selectedOption = q.options.find((opt) => opt.id === selectedOptionId);
      return selectedOption?.isCorrect;
    }).length;

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container py-8">
          {/* Results Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Quiz Concluído!
            </h1>
            <div className="inline-block bg-white rounded-lg p-8 shadow-lg">
              <div className="text-5xl font-bold text-green-600 mb-2">
                {score}%
              </div>
              <p className="text-gray-600 text-lg">
                {correctAnswers} de {selectedQuiz.questions.length} questões corretas
              </p>
            </div>
          </div>

          {/* Results Details */}
          <div className="space-y-4 mb-8">
            {selectedQuiz.questions.map((question, index) => {
              const selectedOptionId = answers[question.id];
              const selectedOption = question.options.find(
                (opt) => opt.id === selectedOptionId
              );
              const isCorrect = selectedOption?.isCorrect;

              return (
                <Card key={question.id} className="p-6">
                  <div className="flex items-start gap-4">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Questão {index + 1}: {question.question}
                      </h3>
                      <p className="text-sm text-gray-700 mb-2">
                        Sua resposta:{" "}
                        <span className={isCorrect ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                          {selectedOption?.text || "Não respondida"}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-gray-700 mb-2">
                          Resposta correta:{" "}
                          <span className="text-green-600 font-medium">
                            {question.options.find((opt) => opt.isCorrect)?.text}
                          </span>
                        </p>
                      )}
                      {question.explanation && (
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded mt-2">
                          <strong>Explicação:</strong> {question.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={() => setSelectedSubject(null)}
              variant="outline"
              className="flex-1"
            >
              Voltar aos Questionários
            </Button>
            <Button
              onClick={handleRestart}
              className="flex-1 bg-green-500 hover:bg-green-600"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Refazer Quiz
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
