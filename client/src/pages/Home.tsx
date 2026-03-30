import { useState, useEffect } from "react";
import { studyData, getOverallProgress } from "@/lib/studyData";
import { PhaseCard } from "@/components/PhaseCard";
import { SubjectSection } from "@/components/SubjectSection";
import { Progress } from "@/components/ui/progress";

export default function Home() {
  const [activePhaseId, setActivePhaseId] = useState("phase-1");
  const [phases, setPhases] = useState(studyData);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("studyProgress");
    if (saved) {
      try {
        setPhases(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load progress:", e);
      }
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem("studyProgress", JSON.stringify(phases));
  }, [phases]);

  const activePhase = phases.find((p) => p.id === activePhaseId);
  const overallProgress = getOverallProgress(phases);
  const overallPercentage = (overallProgress.completed / overallProgress.total) * 100;

  const handleTaskToggle = (taskId: string) => {
    setPhases(
      phases.map((phase) => ({
        ...phase,
        subjects: phase.subjects.map((subject) => ({
          ...subject,
          tasks: subject.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ),
        })),
      }))
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Minha Jornada de Estudos
            </h1>
            <p className="text-gray-600 mt-2">
              Sprint de Elite: Engenharia de Software (UFG & Regionais)
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Deadline: 20 de Setembro de 2026
            </p>
          </div>

          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                Progresso Geral
              </span>
              <span className="text-sm font-semibold text-green-600">
                {overallProgress.completed}/{overallProgress.total} tarefas
              </span>
            </div>
            <Progress value={overallPercentage} className="h-3" />
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Phases Grid */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Fases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {phases.map((phase) => (
              <PhaseCard
                key={phase.id}
                phase={phase}
                isActive={activePhaseId === phase.id}
                onClick={() => setActivePhaseId(phase.id)}
              />
            ))}
          </div>
        </section>

        {/* Active Phase Details */}
        {activePhase && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Fase {activePhase.number}: {activePhase.title}
            </h2>
            <p className="text-gray-600 mb-6">{activePhase.description}</p>

            <div className="space-y-6">
              {activePhase.subjects.map((subject) => (
                <SubjectSection
                  key={subject.id}
                  subject={subject}
                  onTaskToggle={handleTaskToggle}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container py-6 text-center text-sm text-gray-600">
          <p>
            Plataforma de Estudos • Desenvolvida para acompanhar seu progresso
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Seus dados são salvos localmente no navegador
          </p>
        </div>
      </footer>
    </div>
  );
}
