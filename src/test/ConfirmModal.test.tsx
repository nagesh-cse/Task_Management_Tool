import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ConfirmModal from "../components/ConfirmModal";

describe("ConfirmModal", () => {
    const defaultProps = {
        title: "Delete Task",
        message: "Are you sure?",
        onConfirm: vi.fn(),
        onCancel: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders title and message", () => {
        render(<ConfirmModal {...defaultProps} />);
        expect(screen.getByText("Delete Task")).toBeInTheDocument();
        expect(screen.getByText("Are you sure?")).toBeInTheDocument();
    });

    it("renders default confirm label", () => {
        render(<ConfirmModal {...defaultProps} />);
        expect(screen.getByText("Delete")).toBeInTheDocument();
    });

    it("renders custom confirm label", () => {
        render(<ConfirmModal {...defaultProps} confirmLabel="Remove" />);
        expect(screen.getByText("Remove")).toBeInTheDocument();
    });

    it("calls onConfirm when confirm button is clicked", async () => {
        const user = userEvent.setup();
        render(<ConfirmModal {...defaultProps} />);
        await user.click(screen.getByText("Delete"));
        expect(defaultProps.onConfirm).toHaveBeenCalledTimes(1);
    });

    it("calls onCancel when cancel button is clicked", async () => {
        const user = userEvent.setup();
        render(<ConfirmModal {...defaultProps} />);
        await user.click(screen.getByText("Cancel"));
        expect(defaultProps.onCancel).toHaveBeenCalledTimes(1);
    });

    it("calls onCancel when Escape key is pressed", async () => {
        const user = userEvent.setup();
        render(<ConfirmModal {...defaultProps} />);
        await user.keyboard("{Escape}");
        expect(defaultProps.onCancel).toHaveBeenCalledTimes(1);
    });
});
