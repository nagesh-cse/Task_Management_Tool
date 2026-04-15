import { useState, useMemo, useCallback, useEffect } from "react";
import { List, LayoutGrid, FileText } from "lucide-react";
import type { Task, Priority, FilterStatus, FilterPriority } from "./types/Task";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskStats from "./components/TaskStats";
import SearchFilter from "./components/SearchFilter";
import TaskCard from "./components/TaskCard";
import EditTaskModal from "./components/EditTaskModal";
import ConfirmModal from "./components/ConfirmModal";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow-tasks", []);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("taskflow-dark", false);
  const [isCardView, setIsCardView] = useLocalStorage<boolean>("taskflow-card-view", false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("All");
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>("All");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // Apply dark mode class to html element
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Task counts
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const pendingTasks = totalTasks - completedTasks;

  // Filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        !searchQuery ||
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter]);

  // Handlers
  const addTask = useCallback(
    (data: { title: string; description: string; priority: Priority; dueDate: string }) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        ...data,
        status: "Pending",
        createdAt: Date.now(),
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (updatedTask: Task) => {
      setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
      setEditingTask(null);
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setDeletingTask(null);
    },
    [setTasks]
  );

  const toggleTaskStatus = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, status: t.status === "Completed" ? ("Pending" as const) : ("Completed" as const) }
            : t
        )
      );
    },
    [setTasks]
  );

  // Drag and drop
  const handleDragStart = useCallback((_e: React.DragEvent, id: string) => {
    setDraggedId(id);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, targetId: string) => {
      e.preventDefault();
      if (!draggedId || draggedId === targetId) return;
      setTasks((prev) => {
        const newTasks = [...prev];
        const dragIndex = newTasks.findIndex((t) => t.id === draggedId);
        const dropIndex = newTasks.findIndex((t) => t.id === targetId);
        if (dragIndex === -1 || dropIndex === -1) return prev;
        const [dragged] = newTasks.splice(dragIndex, 1);
        newTasks.splice(dropIndex, 0, dragged);
        return newTasks;
      });
      setDraggedId(null);
    },
    [draggedId, setTasks]
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-white to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode((d) => !d)} />

        {/* Stats */}
        <section className="mb-6">
          <TaskStats total={totalTasks} pending={pendingTasks} completed={completedTasks} />
        </section>

        {/* Create Task */}
        <section className="mb-6">
          <TaskForm onAddTask={addTask} />
        </section>

        {/* Search & Filter */}
        <section className="mb-6">
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
          />
        </section>

        {/* View Toggle */}
        <section className="mb-6 flex justify-end">
          <div className="flex items-center bg-white dark:bg-gray-800/90 border border-gray-200/80 dark:border-gray-700/60 rounded-xl p-0.5 shadow-sm">
            <button
              onClick={() => { if (isCardView) setIsCardView((v) => !v); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${!isCardView
                ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
            <button
              onClick={() => { if (!isCardView) setIsCardView((v) => !v); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${isCardView
                ? "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
          </div>
        </section>

        {/* Task List */}
        <section>
          {filteredTasks.length === 0 ? (
            <div className="text-center py-16">
              <div className="mx-auto w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mb-4">
                <FileText className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No tasks found</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                {tasks.length === 0 ? "Create your first task to get started!" : "Try adjusting your filters"}
              </p>
            </div>
          ) : (
            <div
              className={
                isCardView
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  : "flex flex-col gap-3"
              }
            >
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isCardView={isCardView}
                  onEdit={setEditingTask}
                  onDelete={setDeletingTask}
                  onToggleStatus={toggleTaskStatus}
                  onDragStart={handleDragStart}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Edit Modal */}
      {editingTask && (
        <EditTaskModal task={editingTask} onSave={updateTask} onClose={() => setEditingTask(null)} />
      )}

      {/* Delete Confirmation Modal */}
      {deletingTask && (
        <ConfirmModal
          title="Delete Task"
          message={`Are you sure you want to delete "${deletingTask.title}"? This action cannot be undone.`}
          onConfirm={() => deleteTask(deletingTask.id)}
          onCancel={() => setDeletingTask(null)}
        />
      )}
    </div>
  );
}

export default App;
