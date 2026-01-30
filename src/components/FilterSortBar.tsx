import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { FilterOptions, SortOptions, SortField } from '../types';

interface FilterSortBarProps {
  filters: FilterOptions;
  sort: SortOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onSortChange: (sort: SortOptions) => void;
  allTags: string[];
}

export const FilterSortBar: React.FC<FilterSortBarProps> = ({
  filters,
  sort,
  onFilterChange,
  onSortChange,
  allTags,
}) => {
  const [showFilters, setShowFilters] = React.useState(false);

  const handleSortFieldChange = (field: SortField) => {
    if (sort.field === field) {
      // Toggle order if same field
      onSortChange({ field, order: sort.order === 'asc' ? 'desc' : 'asc' });
    } else {
      onSortChange({ field, order: 'desc' });
    }
  };

  return (
    <div className="mb-6 space-y-4">
      {/* Search and filter buttons */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
            placeholder="🔍 Search tasks, tags, or descriptions..."
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all"
          />
          {filters.searchQuery && (
            <button
              onClick={() => onFilterChange({ ...filters, searchQuery: '' })}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
            showFilters
              ? 'bg-primary-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-300'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border-2 border-blue-200 space-y-4 animate-slide-down">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Show completed */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.showCompleted}
                onChange={(e) => onFilterChange({ ...filters, showCompleted: e.target.checked })}
                className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                Show Completed
              </span>
            </label>

            {/* Show archived */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.showArchived}
                onChange={(e) => onFilterChange({ ...filters, showArchived: e.target.checked })}
                className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                Show Archived
              </span>
            </label>

            {/* Priority filter */}
            <div>
              <label className="block font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={filters.priority || ''}
                onChange={(e) => onFilterChange({ ...filters, priority: e.target.value as any || undefined })}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">All priorities</option>
                <option value="high">🔥 High</option>
                <option value="medium">⚡ Medium</option>
                <option value="low">🌱 Low</option>
              </select>
            </div>
          </div>

          {/* Tags filter */}
          {allTags.length > 0 && (
            <div>
              <label className="block font-medium text-gray-700 mb-2">Tags</label>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => {
                  const isSelected = filters.tags?.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => {
                        const newTags = isSelected
                          ? (filters.tags || []).filter(t => t !== tag)
                          : [...(filters.tags || []), tag];
                        onFilterChange({ ...filters, tags: newTags.length > 0 ? newTags : undefined });
                      }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        isSelected
                          ? 'bg-accent-600 text-white shadow-md'
                          : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-accent-300'
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sort options */}
          <div>
            <label className="block font-medium text-gray-700 mb-2 flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort By
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { field: 'createdAt' as SortField, label: '📅 Created' },
                { field: 'updatedAt' as SortField, label: '🔄 Updated' },
                { field: 'priority' as SortField, label: '⭐ Priority' },
                { field: 'progress' as SortField, label: '📊 Progress' },
                { field: 'title' as SortField, label: '🔤 Title' },
              ].map(({ field, label }) => {
                const isActive = sort.field === field;
                return (
                  <button
                    key={field}
                    onClick={() => handleSortFieldChange(field)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span className="ml-2">
                        {sort.order === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
