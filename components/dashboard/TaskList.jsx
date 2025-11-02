import React from "react";
import TaskItem from "./TaskItem";
import { Draggable } from "@hello-pangea/dnd";

export default function TaskList({ tasks, isLoading, onEdit, onDelete, onToggleComplete }) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="neomorph rounded-2xl p-6 animate-pulse">
            <div className="h-6 rounded w-3/4 mb-3" style={{backgroundColor: 'var(--shadow-dark)'}}></div>
            <div className="h-4 rounded w-1/2" style={{backgroundColor: 'var(--shadow-dark)'}}></div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="neomorph rounded-2xl p-12 text-center">
        <p className="text-xl" style={{ color: "var(--text-light-color)" }}>
          No tasks found. Create your first task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task, index) => (
        <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.draggableProps}
            >
              <TaskItem
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
                isDragging={snapshot.isDragging}
                dragHandleProps={provided.dragHandleProps}
              />
            </div>
          )}
        </Draggable>
      ))}
    </div>
  );
}