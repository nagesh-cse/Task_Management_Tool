import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "../components/Header";

describe("Header", () => {
    it("renders the app name", () => {
        render(<Header darkMode={false} onToggleDarkMode={() => { }} />);
        expect(screen.getByText("TaskFlow")).toBeInTheDocument();
    });

    it("renders the tagline", () => {
        render(<Header darkMode={false} onToggleDarkMode={() => { }} />);
        expect(screen.getByText("Manage your tasks efficiently")).toBeInTheDocument();
    });

    it("calls onToggleDarkMode when toggle is clicked", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        render(<Header darkMode={false} onToggleDarkMode={onToggle} />);

        const toggle = screen.getByRole("switch");
        await user.click(toggle);
        expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it("shows aria-checked false when darkMode is off", () => {
        render(<Header darkMode={false} onToggleDarkMode={() => { }} />);
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    });

    it("shows aria-checked true when darkMode is on", () => {
        render(<Header darkMode={true} onToggleDarkMode={() => { }} />);
        expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    });
});
