import { Check, Calendar, Pencil, Trash2 } from "lucide-react";
import type { Task, Priority } from "../types/Task";

interface TaskCardProps {
    task: Task;
    isCardView: boolean;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
    onToggleStatus: (id: string) => void;
    onDragStart: (e: React.DragEvent, id: string) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent, id: string) => void;
}

const priorityConfig: Record<Priority, { bg: string; text: string; dot: string; border: string; glow: string }> = {
    High: {
        bg: "bg-red-50 dark:bg-red-950/40",
        text: "text-red-600 dark:text-red-400",
        dot: "bg-red-500",
        border: "border-red-200 dark:border-red-800/50",
        glow: "shadow-red-500/10",
    },
    Medium: {
        bg: "bg-amber-50 dark:bg-amber-950/40",
        text: "text-amber-600 dark:text-amber-400",
        dot: "bg-amber-500",
        border: "border-amber-200 dark:border-amber-800/50",
        glow: "shadow-amber-500/10",
    },
    Low: {
        bg: "bg-emerald-50 dark:bg-emerald-950/40",
        text: "text-emerald-600 dark:text-emerald-400",
        dot: "bg-emerald-500",
        border: "border-emerald-200 dark:border-emerald-800/50",
        glow: "shadow-emerald-500/10",
    },
};

const TaskCard = ({
    task,
    isCardView,
    onEdit,
    onDelete,
    onToggleStatus,
    onDragStart,
    onDragOver,
    onDrop,
}: TaskCardProps) => {
    const isCompleted = task.status === "Completed";
    const isOverdue = !isCompleted && new Date(task.dueDate) < new Date(new Date().toDateString());
    const pConfig = priorityConfig[task.priority];

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    const getDaysLeft = () => {
        if (isCompleted) return null;
        const diff = Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        if (diff < 0) return `${Math.abs(diff)}d overdue`;
        if (diff === 0) return "Today";
        if (diff === 1) return "Tomorrow";
        return `${diff}d left`;
    };

    const daysLeft = getDaysLeft();

    // Card View Layout
    if (isCardView) {
        return (
            <div
                draggable
                onDragStart={(e) => onDragStart(e, task.id)}
                onDragOver={onDragOver}
                onDrop={(e) => onDrop(e, task.id)}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-grab active:cursor-grabbing hover:shadow-xl ${isCompleted
                    ? "bg-gray-50/80 dark:bg-gray-800/40 border-gray-200/60 dark:border-gray-700/40 opacity-70 hover:opacity-90"
                    : `bg-white dark:bg-gray-800/90 ${pConfig.border} hover:${pConfig.glow}`
                    }`}
            >
                {/* Top Priority Bar */}
                <div className={`h-1.5 w-full ${pConfig.dot}`} />

                <div className="p-5">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                        <h3
                            className={`font-bold text-gray-900 dark:text-gray-100 text-base leading-snug transition-all duration-300 ${isCompleted ? "line-through text-gray-400 dark:text-gray-500" : ""
                                }`}
                        >
                            {task.title}
                        </h3>
                        <button
                            onClick={() => onToggleStatus(task.id)}
                            className={`shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-110 ${isCompleted
                                ? "bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-500/30"
                                : "border-gray-300 dark:border-gray-600 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
                                }`}
                            title={isCompleted ? "Mark as Pending" : "Mark as Completed"}
                        >
                            {isCompleted && (
                                <Check className="h-3.5 w-3.5" />
                            )}
                        </button>
                    </div>

                    {/* Description */}
                    <p
                        className={`text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2 ${isCompleted ? "line-through" : ""
                            }`}
                    >
                        {task.description}
                    </p>

                    {/* Badges */}
                    <div className="flex items-center gap-2 flex-wrap mb-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${pConfig.bg} ${pConfig.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${pConfig.dot}`} />
                            {task.priority}
                        </span>

                        <span
                            className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium ${isOverdue
                                ? "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                                : "bg-gray-100 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400"
                                }`}
                        >
                            <Calendar className="h-3 w-3" />
                            {formatDate(task.dueDate)}
                        </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700/50">
                        <div className="flex items-center gap-1">
                            {daysLeft && (
                                <span className={`text-xs font-medium ${isOverdue ? "text-red-500" : "text-gray-400 dark:text-gray-500"}`}>
                                    {daysLeft}
                                </span>
                            )}
                            {isCompleted && (
                                <span className="text-xs font-medium text-emerald-500">Completed</span>
                            )}
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => onEdit(task)}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all cursor-pointer"
                                title="Edit"
                            >
                                <Pencil className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => onDelete(task)}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                                title="Delete"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // List View Layout
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, task.id)}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, task.id)}
            className={`group relative flex items-center gap-4 p-4 md:p-5 rounded-2xl border transition-all duration-300 cursor-grab active:cursor-grabbing hover:shadow-md ${isCompleted
                ? "bg-gray-50/80 dark:bg-gray-800/40 border-gray-200/60 dark:border-gray-700/40 opacity-70 hover:opacity-90"
                : "bg-white dark:bg-gray-800/90 border-gray-200/80 dark:border-gray-700/60 hover:border-indigo-200 dark:hover:border-indigo-800/50"
                }`}
        >
            {/* Priority Indicator */}
            <div className={`hidden md:block w-1 self-stretch rounded-full ${pConfig.dot}`} />

            {/* Checkbox */}
            <button
                onClick={() => onToggleStatus(task.id)}
                className={`shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 cursor-pointer hover:scale-110 ${isCompleted
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-500/30"
                    : "border-gray-300 dark:border-gray-600 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
                    }`}
                title={isCompleted ? "Mark as Pending" : "Mark as Completed"}
            >
                {isCompleted && (
                    <Check className="h-3.5 w-3.5" />
                )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                    <h3
                        className={`font-semibold text-sm md:text-base text-gray-900 dark:text-gray-100 truncate transition-all duration-300 ${isCompleted ? "line-through text-gray-400 dark:text-gray-500" : ""
                            }`}
                    >
                        {task.title}
                    </h3>
                </div>
                <p className={`text-xs md:text-sm text-gray-500 dark:text-gray-400 truncate ${isCompleted ? "line-through" : ""}`}>
                    {task.description}
                </p>
            </div>

            {/* Badges */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${pConfig.bg} ${pConfig.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${pConfig.dot}`} />
                    {task.priority}
                </span>

                <span
                    className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium ${isOverdue
                        ? "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400"
                        : "bg-gray-100 dark:bg-gray-700/60 text-gray-500 dark:text-gray-400"
                        }`}
                >
                    {formatDate(task.dueDate)}
                    {daysLeft && (
                        <span className={`ml-1 ${isOverdue ? "text-red-500" : "text-gray-400"}`}>• {daysLeft}</span>
                    )}
                </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                <button
                    onClick={() => onEdit(task)}
                    className="p-2 rounded-xl text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all cursor-pointer"
                    title="Edit"
                >
                    <Pencil className="h-4 w-4" />
                </button>
                <button
                    onClick={() => onDelete(task)}
                    className="p-2 rounded-xl text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                    title="Delete"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
