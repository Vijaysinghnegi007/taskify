
import React, { useState, useEffect } from "react";
import { X, Save, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function TaskEditor({ task, onSave, onCancel, isLoading }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    due_date: "",
    priority: "medium",
    tags: [],
    completed: false
  });
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        due_date: task.due_date || "",
        priority: task.priority || "medium",
        tags: task.tags || [],
        completed: task.completed || false
      });
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    onSave(formData);
  };

  const addTag = () => {
    if (tagInput.trim() && formData.tags.length < 5 && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()]
      });
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="neomorph rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-color)" }}>
            {task ? "Edit Task" : "New Task"}
          </h2>
          <button
            onClick={onCancel}
            className="neomorph neomorph-hover p-2 rounded-lg transition-all"
          >
            <X className="w-5 h-5" style={{ color: "var(--text-light-color)" }} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-color)" }}>
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="neomorph-inset w-full px-4 py-3 rounded-xl outline-none"
              style={{ color: "var(--text-color)" }}
              placeholder="Enter task title..."
              maxLength={100}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-color)" }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="neomorph-inset w-full px-4 py-3 rounded-xl outline-none resize-none"
              style={{ color: "var(--text-color)" }}
              placeholder="Enter task description..."
              rows={4}
              maxLength={500}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-color)" }}>
                Due Date
              </label>
              <input
                type="date"
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="neomorph-inset w-full px-4 py-3 rounded-xl outline-none"
                style={{ color: "var(--text-color)" }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-color)" }}>
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="neomorph-inset w-full px-4 py-3 rounded-xl outline-none"
                style={{ color: "var(--text-color)" }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="done_today">Done Today</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-color)" }}>
              Tags (max 5)
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                className="neomorph-inset flex-1 px-4 py-3 rounded-xl outline-none"
                style={{ color: "var(--text-color)" }}
                placeholder="Add a tag..."
                disabled={formData.tags.length >= 5}
              />
              <button
                type="button"
                onClick={addTag}
                disabled={formData.tags.length >= 5}
                className="neomorph neomorph-hover px-4 py-3 rounded-xl transition-all disabled:opacity-50"
              >
                <Plus className="w-5 h-5" style={{ color: "#6b7cff" }} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="neomorph px-3 py-1 rounded-lg text-sm flex items-center gap-2"
                  style={{ color: "#6b7cff" }}
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:opacity-70"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="neomorph neomorph-hover flex-1 px-6 py-3 rounded-xl transition-all"
            >
              <span style={{ color: "var(--text-light-color)" }} className="font-semibold">
                Cancel
              </span>
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="neomorph neomorph-hover flex-1 px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: "#6b7cff" }}
            >
              <Save className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">
                {isLoading ? "Saving..." : "Save Task"}
              </span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
