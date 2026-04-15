import { useState } from "react";
import { Plus, Calendar, ChevronDown, Clock } from "lucide-react";
import type { Priority } from "../types/Task";

interface TaskFormProps {
    onAddTask: (task: { title: string; description: string; priority: Priority; dueDate: string }) => void;
}

const priorityColors: Record<Priority, string> = {
    Low: "bg-emerald-500",
    Medium: "bg-amber-500",
    High: "bg-red-500",
};

const TaskForm = ({ onAddTask }: TaskFormProps) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<Priority>("Low");
    const [dueDate, setDueDate] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !description.trim() || !dueDate) return;
        onAddTask({ title: title.trim(), description: description.trim(), priority, dueDate });
        setTitle("");
        setDescription("");
        setPriority("Low");
        setDueDate("");
        setIsOpen(false);
    };

    const getDaysUntilDue = (): { text: string; color: string } | null => {
        if (!dueDate) return null;
        const diff = Math.ceil((new Date(dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        if (diff < 0) return { text: `${Math.abs(diff)}d overdue`, color: "text-red-500 bg-red-50 dark:bg-red-950/40" };
        if (diff === 0) return { text: "Today", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40" };
        if (diff === 1) return { text: "Tomorrow", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40" };
        if (diff <= 7) return { text: `${diff}d left`, color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40" };
        return { text: `${diff}d left`, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40" };
    };

    return (
        <div>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-center gap-2.5 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${isOpen
                    ? "bg-gray-500 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-500"
                    : "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                    }`}
            >
                <span className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                    <Plus className="h-5 w-5" />
                </span>
                {isOpen ? "Close" : "Create New Task"}
            </button>

            <div
                className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "max-h-175 opacity-100 mt-4" : "max-h-0 opacity-0"
                    }`}
            >
                <form
                    onSubmit={handleSubmit}
                    className="relative overflow-hidden bg-white dark:bg-gray-800/90 p-6 md:p-8 rounded-2xl shadow-xl dark:shadow-2xl border border-gray-200/80 dark:border-gray-700/60"
                >
                    {/* Decorative gradient */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500 dark:bg-indigo-400" />

                    <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
                        <Plus className="h-5 w-5 text-indigo-500" />
                        Create New Task
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Title */}
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Title <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="What needs to be done?"
                                className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-200"
                                required
                            />
                        </div>

                        {/* Due Date */}
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Due Date <span className="text-red-400">*</span>
                            </label>
                            <div className="relative group/date">
                                {/* Calendar Icon */}
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-gray-500 group-focus-within/date:text-indigo-500 transition-colors duration-200">
                                    <Calendar className="h-5 w-5" />
                                </div>
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    className="w-full border border-gray-200 dark:border-gray-600 rounded-xl pl-11 pr-10 py-3 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-200 appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:top-0 [&::-webkit-calendar-picker-indicator]:w-[45%] [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                    required
                                />
                                {/* Custom calendar trigger icon (right side) */}
                                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-gray-500 group-focus-within/date:text-indigo-500 transition-colors duration-200">
                                    <ChevronDown className="h-4 w-4" />
                                </div>
                            </div>
                            {/* Days until due badge */}
                            {dueDate && getDaysUntilDue() && (
                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold mt-1.5 transition-all duration-300 ${getDaysUntilDue()!.color}`}>
                                    <Clock className="h-3 w-3" />
                                    {getDaysUntilDue()!.text}
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2 space-y-1.5">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Description <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Add details about this task..."
                                rows={3}
                                className="w-full border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-700 outline-none transition-all duration-200 resize-none"
                                required
                            />
                        </div>

                        {/* Priority */}
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Priority</label>
                            <div className="flex gap-2">
                                {(["Low", "Medium", "High"] as Priority[]).map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setPriority(p)}
                                        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer border-2 ${priority === p
                                            ? p === "Low"
                                                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 shadow-sm"
                                                : p === "Medium"
                                                    ? "border-amber-500 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 shadow-sm"
                                                    : "border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 shadow-sm"
                                            : "border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-500"
                                            }`}
                                    >
                                        <span className="flex items-center justify-center gap-1.5">
                                            <span className={`w-2 h-2 rounded-full ${priorityColors[p]}`} />
                                            {p}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-6 pt-5 border-t border-gray-100 dark:border-gray-700/60">
                        <button
                            type="submit"
                            className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                        >
                            Create Task
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-6 py-3 rounded-xl font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 cursor-pointer"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;
