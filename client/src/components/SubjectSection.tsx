import { Subject, Task } from "@/lib/studyData";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ExternalLink } from "lucide-react";

interface SubjectSectionProps {
  subject: Subject;
  onTaskToggle: (taskId: string) => void;
}

export function SubjectSection({ subject, onTaskToggle }: SubjectSectionProps) {
  const completedTasks = subject.tasks.filter((t) => t.completed).length;
  const totalTasks = subject.tasks.length;

  return (
    <Card className="p-6 mb-6">
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              {subject.icon} {subject.name}
            </h3>
            {subject.instructor && (
              <p className="text-sm text-gray-600 mt-1">
                Instrutor: {subject.instructor}
              </p>
            )}
          </div>
          <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            {completedTasks}/{totalTasks}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completedTasks / totalTasks) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {subject.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={() => onTaskToggle(task.id)}
          />
        ))}
      </div>
    </Card>
  );
}

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
}

function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <Checkbox
        checked={task.completed}
        onCheckedChange={onToggle}
        className="mt-1"
      />
      <div className="flex-1 min-w-0">
        <label
          className={`text-sm cursor-pointer block ${
            task.completed
              ? "text-gray-500 line-through"
              : "text-gray-900 font-medium"
          }`}
        >
          {task.title}
        </label>
        {task.notes && (
          <p className="text-xs text-gray-600 mt-1">{task.notes}</p>
        )}
      </div>
      {task.playlistUrl && (
        <a
          href={task.playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 p-2 text-gray-400 hover:text-green-600 transition-colors"
          title="Abrir playlist"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}
