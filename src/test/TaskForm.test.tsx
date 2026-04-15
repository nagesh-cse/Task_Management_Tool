import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskForm from "../components/TaskForm";

const openForm = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.click(screen.getByRole("button", { name: /create new task/i }));
};

describe("TaskForm", () => {
    it("renders the create task button", () => {
        render(<TaskForm onAddTask={() => { }} />);
        expect(screen.getByRole("button", { name: /create new task/i })).toBeInTheDocument();
    });

    it("shows the form when button is clicked", async () => {
        const user = userEvent.setup();
        render(<TaskForm onAddTask={() => { }} />);
        await openForm(user);
        expect(screen.getByPlaceholderText("What needs to be done?")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Add details about this task...")).toBeInTheDocument();
    });

    it("shows Close text when form is open", async () => {
        const user = userEvent.setup();
        render(<TaskForm onAddTask={() => { }} />);
        await openForm(user);
        expect(screen.getByRole("button", { name: /close/i })).toBeInTheDocument();
    });

    it("calls onAddTask with form data on submit", async () => {
        const user = userEvent.setup();
        const onAdd = vi.fn();
        render(<TaskForm onAddTask={onAdd} />);

        // Open form
        await openForm(user);

        // Fill form
        await user.type(screen.getByPlaceholderText("What needs to be done?"), "My Task");
        await user.type(screen.getByPlaceholderText("Add details about this task..."), "Task details");
        const dateInput = document.querySelector('input[type="date"]') as HTMLInputElement;
        await user.type(dateInput, "2026-12-25");

        // Submit
        await user.click(screen.getByRole("button", { name: /^create task$/i }));

        expect(onAdd).toHaveBeenCalledWith({
            title: "My Task",
            description: "Task details",
            priority: "Low",
            dueDate: "2026-12-25",
        });
    });

    it("renders priority buttons", async () => {
        const user = userEvent.setup();
        render(<TaskForm onAddTask={() => { }} />);
        await openForm(user);
        expect(screen.getByText("Low")).toBeInTheDocument();
        expect(screen.getByText("Medium")).toBeInTheDocument();
        expect(screen.getByText("High")).toBeInTheDocument();
    });

    it("clears form after submission", async () => {
        const user = userEvent.setup();
        render(<TaskForm onAddTask={() => { }} />);

        await openForm(user);
        await user.type(screen.getByPlaceholderText("What needs to be done?"), "Test");
        await user.type(screen.getByPlaceholderText("Add details about this task..."), "Desc");
        const dateInput = document.querySelector('input[type="date"]') as HTMLInputElement;
        await user.type(dateInput, "2026-12-25");
        await user.click(screen.getByRole("button", { name: /^create task$/i }));

        // Form should close (button reverts to Create New Task)
        expect(screen.getByRole("button", { name: /create new task/i })).toBeInTheDocument();
    });
});
