
import React from "react";
import { CheckCircle, Clock, AlertCircle, TrendingUp } from "lucide-react";

export default function StatsPanel({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = tasks.filter(t => !t.completed).length;
  const highPriorityTasks = tasks.filter(t => t.priority === "high" && !t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      icon: CheckCircle,
      label: "Completed",
      value: completedTasks,
      color: "#6b7cff"
    },
    {
      icon: Clock,
      label: "Active",
      value: activeTasks,
      color: "#ff6b6b"
    },
    {
      icon: AlertCircle,
      label: "High Priority",
      value: highPriorityTasks,
      color: "#ffa500"
    },
    {
      icon: TrendingUp,
      label: "Completion Rate",
      value: `${completionRate}%`,
      color: "#4ecdc4"
    }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text-color)" }}>
        Overview
      </h2>
      {stats.map((stat, index) => (
        <div key={index} className="neomorph rounded-2xl p-6 transition-all hover:scale-105">
          <div className="flex items-center gap-4">
            <div 
              className="neomorph rounded-xl p-3"
              style={{ backgroundColor: stat.color + "20" }}
            >
              <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--text-light-color)" }}>
                {stat.label}
              </p>
              <p className="text-2xl font-bold" style={{ color: "var(--text-color)" }}>
                {stat.value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
