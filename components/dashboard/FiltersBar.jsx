
import React from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";

export default function FiltersBar({ 
  filter, 
  setFilter, 
  sortBy, 
  setSortBy, 
  searchQuery, 
  setSearchQuery 
}) {
  return (
    <div className="neomorph rounded-2xl p-6 mb-6">
      <div className="grid md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: "var(--text-light-color)" }} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="neomorph-inset w-full pl-10 pr-4 py-3 rounded-xl outline-none"
            style={{ color: "var(--text-color)" }}
          />
        </div>

        {/* Filter */}
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: "var(--text-light-color)" }} />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="neomorph-inset w-full pl-10 pr-4 py-3 rounded-xl outline-none appearance-none"
            style={{ color: "var(--text-color)" }}
          >
            <option value="all">All Tasks</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Sort */}
        <div className="relative">
          <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: "var(--text-light-color)" }} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="neomorph-inset w-full pl-10 pr-4 py-3 rounded-xl outline-none appearance-none"
            style={{ color: "var(--text-color)" }}
          >
            <option value="order">Custom Order</option>
            <option value="created_date">Date Created</option>
            <option value="due_date">Due Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>
    </div>
  );
}
