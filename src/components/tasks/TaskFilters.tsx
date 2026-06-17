type Filter = "All" | "Work" | "Personal" | "Health" | "Family" | "Learning";

interface TaskFiltersProps {
    filter: Filter;
    setFilter: (value: Filter) => void;
    search: string;
    setSearch: (value: string) => void;
  }

export default function TaskFilters({
    filter,
    setFilter,
    search,
    setSearch,
  }: TaskFiltersProps) {
    const filters: Filter[] = [
      "All",
      "Work",
      "Personal",
      "Health",
      "Family",
      "Learning",
    ];
  
    return (
      <div className="mt-5 space-y-3">
  
        {/* SEARCH (WORKING) */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full px-4 py-2 border rounded-lg text-sm"
        />
  
        {/* FILTER CHIPS (WORKING) */}
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1 rounded-full border text-sm transition-all
                ${
                  filter === f
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-700"
                }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    );
  }
