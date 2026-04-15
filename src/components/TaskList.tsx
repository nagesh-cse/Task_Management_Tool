const TaskList = ({ tasks, onDeleteTask, onToggleStatus, isCardView }: {
    tasks: any[];
    onDeleteTask: (id: number) => void;
    onToggleStatus: (id: number) => void;
    isCardView: boolean;
}) => {
    return (
        <div className={`grid ${isCardView ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-4"}`}>
            {tasks.map((task, index) => (
                <div
                    key={index}
                    className={`p-4 rounded shadow-md ${task.status === "Completed" ? "bg-green-100" : "bg-white"
                        }`}
                >
                    <h3 className="text-lg font-bold">{task.title}</h3>
                    <p>{task.description}</p>
                    <p className="text-sm">Priority: {task.priority}</p>
                    <p className="text-sm">Due Date: {task.dueDate}</p>
                    <p className="text-sm font-medium">
                        Status: {task.status}
                    </p>
                    <div className="flex space-x-2 mt-2">
                        <button
                            onClick={() => onToggleStatus(index)}
                            className="bg-yellow-500 text-white px-2 py-1 rounded"
                        >
                            {task.status === "Completed" ? "Mark Pending" : "Mark Completed"}
                        </button>
                        <button
                            onClick={() => onDeleteTask(index)}
                            className="bg-red-500 text-white px-2 py-1 rounded"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;