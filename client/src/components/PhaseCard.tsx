import { Phase, getPhaseProgress } from "@/lib/studyData";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface PhaseCardProps {
  phase: Phase;
  isActive: boolean;
  onClick: () => void;
}

export function PhaseCard({ phase, isActive, onClick }: PhaseCardProps) {
  const { completed, total } = getPhaseProgress(phase);
  const progressPercentage = (completed / total) * 100;

  const startDate = new Date(phase.startDate).toLocaleDateString("pt-BR", {
    month: "short",
    day: "numeric",
  });
  const endDate = new Date(phase.endDate).toLocaleDateString("pt-BR", {
    month: "short",
    day: "numeric",
  });

  return (
    <Card
      onClick={onClick}
      className={`p-6 cursor-pointer transition-all duration-200 ${
        isActive
          ? "ring-2 ring-green-500 shadow-lg"
          : "hover:shadow-md"
      }`}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Fase {phase.number}: {phase.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{phase.description}</p>
          <p className="text-xs text-gray-500 mt-2">
            {startDate} — {endDate}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">
              Progresso
            </span>
            <span className="text-sm font-semibold text-green-600">
              {completed}/{total}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {phase.subjects.map((subject) => (
            <div
              key={subject.id}
              className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700 font-medium"
            >
              {subject.icon} {subject.name}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
