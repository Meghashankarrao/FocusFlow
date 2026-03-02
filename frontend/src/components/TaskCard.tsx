"use client";

import { CheckCircle2, Circle, MoreVertical, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  subTasks: string[];
  userId: string;
}

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
  onAiGenerate: (id: string, description: string) => void;
}

export default function TaskCard({ task, onUpdate, onDelete, onAiGenerate }: TaskCardProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleStatus = () => {
    const nextStatus = task.status === "DONE" ? "TODO" : "DONE";
    onUpdate({ ...task, status: nextStatus });
  };

  const handleAi = async () => {
    setIsGenerating(true);
    await onAiGenerate(task.id, task.description);
    setIsGenerating(false);
  };

  return (
    <div className="glass task-card rounded-xl p-5 mb-4 border-l-4 border-l-blue-500">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <button onClick={toggleStatus} className="text-gray-400 hover:text-blue-500 transition-colors">
            {task.status === "DONE" ? (
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>
          <div>
            <h3 className={`text-lg font-semibold ${task.status === "DONE" ? "line-through text-gray-500" : ""}`}>
              {task.title}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleAi}
            disabled={isGenerating}
            className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-all disabled:opacity-50"
            title="Generate Sub-tasks with AI"
          >
            <Sparkles className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
          </button>
          <button onClick={() => onDelete(task.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {task.description}
      </p>

      {task.subTasks && task.subTasks.length > 0 && (
        <div className="space-y-2 mt-4">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">AI Sub-tasks</p>
          {task.subTasks.map((sub, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-300 bg-white/5 p-2 rounded-md">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              {sub}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
