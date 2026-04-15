import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchFilter from "../components/SearchFilter";
import type { FilterStatus, FilterPriority } from "../types/Task";

describe("SearchFilter", () => {
    const defaultProps = {
        searchQuery: "",
        onSearchChange: vi.fn(),
        statusFilter: "All" as FilterStatus,
        onStatusFilterChange: vi.fn(),
        priorityFilter: "All" as FilterPriority,
        onPriorityFilterChange: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders search input", () => {
        render(<SearchFilter {...defaultProps} />);
        expect(screen.getByPlaceholderText("Search tasks by title or description...")).toBeInTheDocument();
    });

    it("renders status filter buttons", () => {
        render(<SearchFilter {...defaultProps} />);
        expect(screen.getByText("Status")).toBeInTheDocument();
        expect(screen.getByText("Pending")).toBeInTheDocument();
        expect(screen.getByText("Completed")).toBeInTheDocument();
    });

    it("renders priority filter buttons", () => {
        render(<SearchFilter {...defaultProps} />);
        expect(screen.getByText("Priority")).toBeInTheDocument();
        expect(screen.getByText("Low")).toBeInTheDocument();
        expect(screen.getByText("Medium")).toBeInTheDocument();
        expect(screen.getByText("High")).toBeInTheDocument();
    });

    it("calls onSearchChange when typing in the search input", async () => {
        const user = userEvent.setup();
        render(<SearchFilter {...defaultProps} />);
        const input = screen.getByPlaceholderText("Search tasks by title or description...");
        await user.type(input, "test");
        expect(defaultProps.onSearchChange).toHaveBeenCalled();
    });

    it("calls onStatusFilterChange when a status button is clicked", async () => {
        const user = userEvent.setup();
        render(<SearchFilter {...defaultProps} />);
        await user.click(screen.getByText("Pending"));
        expect(defaultProps.onStatusFilterChange).toHaveBeenCalledWith("Pending");
    });

    it("calls onPriorityFilterChange when a priority button is clicked", async () => {
        const user = userEvent.setup();
        render(<SearchFilter {...defaultProps} />);
        await user.click(screen.getByText("High"));
        expect(defaultProps.onPriorityFilterChange).toHaveBeenCalledWith("High");
    });
});
