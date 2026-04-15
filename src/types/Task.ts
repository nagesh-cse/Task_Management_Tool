export type Priority = "Low" | "Medium" | "High";
export type Status = "Pending" | "Completed";
export type FilterStatus = "All" | "Pending" | "Completed";
export type FilterPriority = "All" | "Low" | "Medium" | "High";

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
    status: Status;
    createdAt: number;
}
