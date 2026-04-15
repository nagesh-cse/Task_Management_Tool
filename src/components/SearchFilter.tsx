import { Search, X } from "lucide-react";
import type { FilterStatus, FilterPriority } from "../types/Task";

interface SearchFilterProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    statusFilter: FilterStatus;
    onStatusFilterChange: (status: FilterStatus) => void;
    priorityFilter: FilterPriority;
    onPriorityFilterChange: (priority: FilterPriority) => void;
}

const SearchFilter = ({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    priorityFilter,
    onPriorityFilterChange,
}: SearchFilterProps) => {
    const statusOptions: FilterStatus[] = ["All", "Pending", "Completed"];
    const priorityOptions: FilterPriority[] = ["All", "Low", "Medium", "High"];

    const statusIcons: Record<FilterStatus, string> = {
        All: "📋",
        Pending: "⏳",
        Completed: "✅",
    };

    const priorityDots: Record<FilterPriority, string> = {
        All: "bg-gray-400",
        Low: "bg-emerald-500",
        Medium: "bg-amber-500",
        High: "bg-red-500",
    };

    return (
        <div className="bg-white dark:bg-gray-800/90 p-4 md:p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700/60 shadow-sm space-y-4">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search tasks by title or description..."
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all"
                />
                {searchQuery && (
                    <button
                        onClick={() => onSearchChange("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            {/* Filters Row */}
            <div className="flex flex-col items-stretch gap-3">
                {/* Status Filter */}
                <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-14 shrink-0">Status</span>
                    {statusOptions.map((status) => (
                        <button
                            key={status}
                            onClick={() => onStatusFilterChange(status)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${statusFilter === status
                                ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-700 shadow-sm"
                                : "bg-gray-100 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
                                }`}
                        >
                            <span className="flex items-center gap-1">
                                <span className="text-[10px]">{statusIcons[status]}</span>
                                {status}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Priority Filter */}
                <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider w-14 shrink-0">Priority</span>
                    {priorityOptions.map((priority) => (
                        <button
                            key={priority}
                            onClick={() => onPriorityFilterChange(priority)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${priorityFilter === priority
                                ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-700 shadow-sm"
                                : "bg-gray-100 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
                                }`}
                        >
                            <span className="flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${priorityDots[priority]}`} />
                                {priority}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchFilter;
