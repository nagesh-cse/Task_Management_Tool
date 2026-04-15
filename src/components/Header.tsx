import { Zap, Moon, Sun } from "lucide-react";

interface HeaderProps {
    darkMode: boolean;
    onToggleDarkMode: () => void;
}

const Header = ({ darkMode, onToggleDarkMode }: HeaderProps) => {
    return (
        <header className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200/60 dark:border-gray-700/60">
            <div className="flex items-center gap-3">
                {/* Logo Icon */}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 dark:shadow-indigo-500/15">
                    <Zap className="h-5 w-5 md:h-6 md:w-6 text-white" />
                </div>
                <div>
                    <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                        <span className="text-indigo-600 dark:text-indigo-400">
                            TaskFlow
                        </span>
                    </h1>
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 -mt-0.5">Manage your tasks efficiently</p>
                </div>
            </div>

            {/* Dark Mode Toggle */}
            <button
                onClick={onToggleDarkMode}
                className="relative w-14 h-7 rounded-full bg-gray-200 dark:bg-gray-700 transition-all duration-500 cursor-pointer shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                role="switch"
                aria-checked={darkMode}
            >
                <div
                    className={`absolute top-0.5 w-6 h-6 rounded-full transition-all duration-500 flex items-center justify-center shadow-md ${darkMode
                        ? "translate-x-7 bg-indigo-500"
                        : "translate-x-0.5 bg-white"
                        }`}
                >
                    {darkMode ? (
                        <Moon className="h-3.5 w-3.5 text-white" />
                    ) : (
                        <Sun className="h-3.5 w-3.5 text-amber-500" />
                    )}
                </div>
            </button>
        </header>
    );
};

export default Header;
