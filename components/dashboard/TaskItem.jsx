import React from "react";
import { Calendar, Edit2, Trash2, Tag, GripVertical } from "lucide-react";
import { format } from "date-fns";

export default function TaskItem({ task, onEdit, onDelete, onToggleComplete, isDragging, dragHandleProps }) {
  const priorityColors = {
    low: "#4ecdc4",
    medium: "#ffa500",
    high: "#ff6b6b",
    done_today: "#10b981"
  };

  const priorityLabels = {
    low: "LOW",
    medium: "MEDIUM",
    high: "HIGH",
    done_today: "DONE TODAY"
  };

  return (
    <div 
      className={`neomorph neomorph-hover rounded-2xl p-6 transition-all flex items-start gap-3 ${isDragging ? 'neomorph-pressed' : ''}`}
    >
      <div {...dragHandleProps} className="mt-1 cursor-grab" style={{ color: "var(--text-light-color)" }}>
        <GripVertical className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            <button
              onClick={() => onToggleComplete(task)}
              className={`neomorph rounded-lg w-6 h-6 flex-shrink-0 mt-1 transition-all ${
                task.completed ? 'neomorph-pressed' : ''
              }`}
              style={task.completed ? { backgroundColor: "#6b7cff" } : {}}
            >
              {task.completed && (
                <svg className="w-4 h-4 m-auto text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>

            <div className="flex-1">
              <h3 
                className={`text-lg font-semibold mb-2 ${task.completed ? 'line-through opacity-50' : ''}`}
                style={{ color: "var(--text-color)" }}
              >
                {task.title}
              </h3>
              {task.description && (
                <p 
                  className={`mb-3 ${task.completed ? 'opacity-50' : ''}`}
                  style={{ color: "var(--text-light-color)" }}
                >
                  {task.description}
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                {task.priority && (
                  <span 
                    className="neomorph-inset px-3 py-1 rounded-lg text-sm font-medium"
                    style={{ color: priorityColors[task.priority] }}
                  >
                    {priorityLabels[task.priority]}
                  </span>
                )}
                {task.due_date && (
                  <span 
                    className="neomorph-inset px-3 py-1 rounded-lg text-sm flex items-center gap-2"
                    style={{ color: "var(--text-light-color)" }}
                  >
                    <Calendar className="w-4 h-4" />
                    {format(new Date(task.due_date), "MMM d, yyyy")}
                  </span>
                )}
                {task.tags && task.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="neomorph-inset px-3 py-1 rounded-lg text-sm flex items-center gap-1"
                        style={{ color: "#6b7cff" }}
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(task)}
              className="neomorph neomorph-hover p-3 rounded-lg transition-all"
            >
              <Edit2 className="w-4 h-4" style={{ color: "#6b7cff" }} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="neomorph neomorph-hover p-3 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" style={{ color: "#ff6b6b" }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}