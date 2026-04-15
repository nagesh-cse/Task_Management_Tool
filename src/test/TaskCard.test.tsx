import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskCard from "../components/TaskCard";
import type { Task } from "../types/Task";

const createTask = (overrides: Partial<Task> = {}): Task => ({
    id: "test-1",
    title: "Test Task",
    description: "Test description",
    priority: "Medium",
    dueDate: "2026-12-31",
    status: "Pending",
    createdAt: Date.now(),
    ...overrides,
});

describe("TaskCard", () => {
    const defaultProps = {
        isCardView: true,
        onEdit: vi.fn(),
        onDelete: vi.fn(),
        onToggleStatus: vi.fn(),
        onDragStart: vi.fn() as unknown as (e: React.DragEvent, id: string) => void,
        onDragOver: vi.fn() as unknown as (e: React.DragEvent) => void,
        onDrop: vi.fn() as unknown as (e: React.DragEvent, id: string) => void,
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders task title", () => {
        render(<TaskCard task={createTask()} {...defaultProps} />);
        expect(screen.getByText("Test Task")).toBeInTheDocument();
    });

    it("renders task description", () => {
        render(<TaskCard task={createTask()} {...defaultProps} />);
        expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("renders priority badge", () => {
        render(<TaskCard task={createTask({ priority: "High" })} {...defaultProps} />);
        expect(screen.getByText("High")).toBeInTheDocument();
    });

    it("shows Completed text for completed tasks in card view", () => {
        render(<TaskCard task={createTask({ status: "Completed" })} {...defaultProps} isCardView={true} />);
        expect(screen.getByText("Completed")).toBeInTheDocument();
    });

    it("applies line-through for completed tasks", () => {
        render(<TaskCard task={createTask({ status: "Completed" })} {...defaultProps} />);
        const title = screen.getByText("Test Task");
        expect(title.className).toContain("line-through");
    });

    it("calls onToggleStatus when toggle button is clicked", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        render(<TaskCard task={createTask()} {...defaultProps} onToggleStatus={onToggle} />);
        const toggleBtn = screen.getByTitle("Mark as Completed");
        await user.click(toggleBtn);
        expect(onToggle).toHaveBeenCalledWith("test-1");
    });

    it("calls onEdit when edit button is clicked", async () => {
        const user = userEvent.setup();
        const task = createTask();
        const onEdit = vi.fn();
        render(<TaskCard task={task} {...defaultProps} onEdit={onEdit} />);
        await user.click(screen.getByTitle("Edit"));
        expect(onEdit).toHaveBeenCalledWith(task);
    });

    it("calls onDelete when delete button is clicked", async () => {
        const user = userEvent.setup();
        const task = createTask();
        const onDelete = vi.fn();
        render(<TaskCard task={task} {...defaultProps} onDelete={onDelete} />);
        await user.click(screen.getByTitle("Delete"));
        expect(onDelete).toHaveBeenCalledWith(task);
    });

    it("is draggable", () => {
        const { container } = render(<TaskCard task={createTask()} {...defaultProps} />);
        const draggableEl = container.querySelector("[draggable]");
        expect(draggableEl).toBeInTheDocument();
    });
});
