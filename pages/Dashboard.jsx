"use Client"
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import { toast } from "sonner";

import StatsPanel from "../components/dashboard/StatsPanel";
import FiltersBar from "../components/dashboard/FiltersBar";
import TaskList from "../components/dashboard/TaskList";
import TaskEditor from "../components/dashboard/TaskEditor";
import WhatsAppIntegration from "../components/dashboard/WhatsAppIntegration";

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("order");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderedTasks, setOrderedTasks] = useState([]);
  
  const queryClient = useQueryClient();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authenticated = await base44.auth.isAuthenticated();
        setIsAuthenticated(authenticated);
      } catch (error) {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks', sortBy],
    queryFn: () => base44.entities.Task.list(sortBy === 'order' ? 'order' : `-${sortBy}`),
    initialData: [],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (tasks && tasks.length > 0) {
      if (sortBy !== 'order') {
        setOrderedTasks(tasks);
      } else if (orderedTasks.length === 0) {
        setOrderedTasks(tasks);
      }
    }
  }, [tasks, sortBy]);

  const createTaskMutation = useMutation({
    mutationFn: async (taskData) => {
      const allTasks = await base44.entities.Task.list();
      const maxOrder = allTasks.reduce((max, t) => Math.max(t.order || 0, max), 0);
      return base44.entities.Task.create({ ...taskData, order: maxOrder + 1 });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setShowEditor(false);
      setEditingTask(null);
      toast.success("Task created successfully!");
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, taskData }) => base44.entities.Task.update(id, taskData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setShowEditor(false);
      setEditingTask(null);
      toast.success("Task updated successfully!");
    },
  });
  
  const bulkUpdateMutation = useMutation({
    mutationFn: (tasksToUpdate) => Promise.all(
      tasksToUpdate.map(task => base44.entities.Task.update(task.id, { order: task.order }))
    ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success("Tasks reordered successfully!");
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id) => base44.entities.Task.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success("Task deleted successfully!");
    },
  });

  const handleSave = (taskData) => {
    if (editingTask) {
      updateTaskMutation.mutate({ id: editingTask.id, taskData });
    } else {
      createTaskMutation.mutate(taskData);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowEditor(true);
  };

  const handleDelete = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTaskMutation.mutate(taskId);
    }
  };

  const handleToggleComplete = (task) => {
    updateTaskMutation.mutate({
      id: task.id,
      taskData: { ...task, completed: !task.completed }
    });
  };

  const onDragStart = () => {
    const hasActiveFilters = filter !== "all" || searchQuery !== "" || sortBy !== "order";
    
    if (hasActiveFilters) {
      setFilter("all");
      setSearchQuery("");
      setSortBy("order");
      toast.info("Filters cleared to enable task reordering", {
        description: "Tasks are now in custom order mode"
      });
    }
  };

  const onDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const items = Array.from(orderedTasks);
    const [reorderedItem] = items.splice(source.index, 1);
    items.splice(destination.index, 0, reorderedItem);

    const updatedTasks = items.map((task, index) => ({
      ...task,
      order: index
    }));
    
    setOrderedTasks(updatedTasks);
    
    const tasksToUpdate = updatedTasks.map((task, index) => ({
      id: task.id,
      order: index
    }));
    
    bulkUpdateMutation.mutate(tasksToUpdate);
  };

  const filteredTasks = orderedTasks.filter(task => {
    const matchesFilter = 
      filter === "all" || 
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);
    
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--bg-color)" }}>
        <div className="neomorph rounded-2xl p-8">
          <p style={{ color: "var(--text-color)" }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-8 px-4" style={{ backgroundColor: "var(--bg-color)" }}>
        <div className="neomorph rounded-3xl p-12 max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text-color)" }}>
            Welcome to Taskify
          </h2>
          <p className="text-lg mb-8" style={{ color: "var(--text-light-color)" }}>
            Please sign in to access your tasks and boost your productivity.
          </p>
          <button
            onClick={() => base44.auth.redirectToLogin(window.location.pathname)}
            className="neomorph neomorph-hover px-8 py-4 rounded-2xl transition-all inline-block"
          >
            <span className="font-semibold text-lg" style={{ color: 'var(--primary-color)' }}>
              Sign In
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: "var(--bg-color)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <h1 className="text-4xl font-bold" style={{ color: "var(--text-color)" }}>
            My Tasks
          </h1>
          <button
            onClick={() => {
              setEditingTask(null);
              setShowEditor(true);
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span className="font-semibold">New Task</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-1 space-y-6">
            <StatsPanel tasks={tasks} />
            <WhatsAppIntegration />
          </div>
          <div className="lg:col-span-3">
            <FiltersBar
              filter={filter}
              setFilter={setFilter}
              sortBy={sortBy}
              setSortBy={setSortBy}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
            <DragDropContext onDragStart={onDragStart} onDragEnd={onDragEnd}>
              <Droppable droppableId="tasks">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef}>
                    <TaskList
                      tasks={filteredTasks}
                      isLoading={tasksLoading}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onToggleComplete={handleToggleComplete}
                    />
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </div>
        </div>

        {showEditor && (
          <TaskEditor
            task={editingTask}
            onSave={handleSave}
            onCancel={() => {
              setShowEditor(false);
              setEditingTask(null);
            }}
            isLoading={createTaskMutation.isPending || updateTaskMutation.isPending}
          />
        )}
      </div>
    </div>
  );
}