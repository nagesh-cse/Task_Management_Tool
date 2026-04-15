import { ClipboardCheck, Clock, CheckCircle2 } from "lucide-react";

interface TaskStatsProps {
    total: number;
    pending: number;
    completed: number;
}

const TaskStats = ({ total, pending, completed }: TaskStatsProps) => {
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            {/* Total */}
            <div className="relative overflow-hidden bg-white dark:bg-gray-800/80 p-4 md:p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-indigo-500/10 dark:from-indigo-400/20 to-transparent rounded-bl-full" />
                <div className="flex flex-col items-center sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                        <ClipboardCheck className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="text-center sm:text-left">
                        <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{total}</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Total</p>
                    </div>
                </div>
            </div>

            {/* Pending */}
            <div className="relative overflow-hidden bg-white dark:bg-gray-800/80 p-4 md:p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-amber-500/10 dark:from-amber-400/20 to-transparent rounded-bl-full" />
                <div className="flex flex-col items-center sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                        <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div className="text-center sm:text-left">
                        <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{pending}</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Pending</p>
                    </div>
                </div>
            </div>

            {/* Completed */}
            <div className="relative overflow-hidden bg-white dark:bg-gray-800/80 p-4 md:p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-emerald-500/10 dark:from-emerald-400/20 to-transparent rounded-bl-full" />
                <div className="flex flex-col items-center sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                        <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="text-center sm:text-left">
                        <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{completed}</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Done</p>
                    </div>
                </div>
            </div>

            {/* Progress */}
            <div className="relative overflow-hidden bg-white dark:bg-gray-800/80 p-4 md:p-5 rounded-2xl border border-gray-200/80 dark:border-gray-700/60 shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-purple-500/10 dark:from-purple-400/20 to-transparent rounded-bl-full" />
                <div className="flex flex-col items-center sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <div className="relative w-8 h-8 sm:w-10 sm:h-10 shrink-0">
                        <svg className="w-8 h-8 sm:w-10 sm:h-10 -rotate-90" viewBox="0 0 36 36">
                            <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-200 dark:text-gray-700" />
                            <circle
                                cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="3"
                                strokeDasharray={`${completionRate * 0.88} 88`}
                                strokeLinecap="round"
                                className="text-purple-500 dark:text-purple-400 transition-all duration-700"
                            />
                        </svg>
                    </div>
                    <div className="text-center sm:text-left">
                        <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{completionRate}%</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Progress</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskStats;
