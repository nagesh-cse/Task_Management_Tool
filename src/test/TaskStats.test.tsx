import { render, screen } from "@testing-library/react";
import TaskStats from "../components/TaskStats";

describe("TaskStats", () => {
    it("renders all stat values", () => {
        render(<TaskStats total={10} pending={6} completed={4} />);
        expect(screen.getByText("10")).toBeInTheDocument();
        expect(screen.getByText("6")).toBeInTheDocument();
        expect(screen.getByText("4")).toBeInTheDocument();
    });

    it("renders labels", () => {
        render(<TaskStats total={5} pending={3} completed={2} />);
        expect(screen.getByText("Total")).toBeInTheDocument();
        expect(screen.getByText("Pending")).toBeInTheDocument();
        expect(screen.getByText("Done")).toBeInTheDocument();
        expect(screen.getByText("Progress")).toBeInTheDocument();
    });

    it("calculates completion percentage correctly", () => {
        render(<TaskStats total={4} pending={1} completed={3} />);
        expect(screen.getByText("75%")).toBeInTheDocument();
    });

    it("shows 0% when there are no tasks", () => {
        render(<TaskStats total={0} pending={0} completed={0} />);
        expect(screen.getByText("0%")).toBeInTheDocument();
    });

    it("shows 100% when all tasks are completed", () => {
        render(<TaskStats total={5} pending={0} completed={5} />);
        expect(screen.getByText("100%")).toBeInTheDocument();
    });
});
