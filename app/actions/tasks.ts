// actions/tasks.ts
// This file contains Server Actions for our Task Management App.
// The 'use server' directive makes all exported functions Server Actions.
"use server";

import { revalidatePath } from "next/cache"; // Import revalidatePath for cache invalidation
import { redirect } from "next/navigation"; // For redirecting after certain actions (optional for now)

// Define a type for our task, consistent with the mock API
interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
}

// In a real application, these tasks would be stored in a database (e.g., Firestore).
// For now, we'll use a simple in-memory array to simulate database operations.
// This array will reset when the server restarts.
let currentMockTasks: Task[] = [
  {
    id: "task-1",
    title: "Complete Module 6: Server Actions",
    description: "Implement create, update, delete using Server Actions.",
    completed: false,
    priority: "High",
    dueDate: "2025-06-15",
  },
  {
    id: "task-2",
    title: "Refactor TaskList component",
    description: "Update TaskList to use Server Actions for mutations.",
    completed: false,
    priority: "High",
    dueDate: "2025-06-12",
  },
  {
    id: "task-3",
    title: "Set up Next.js authentication",
    description: "Prepare for integrating Firebase Authentication in Module 8.",
    completed: false,
    priority: "Medium",
    dueDate: "2025-06-20",
  },
];

// Server Action to get all tasks (used by page.tsx)
export async function getTasks(): Promise<Task[]> {
  // Simulate database fetch delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return currentMockTasks;
}

// Server Action to add a new task
export async function addTaskAction(formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const title = formData.get("title") as string;

  if (!title || title.trim() === "") {
    console.error("Task title cannot be empty.");
    // In a real app, you'd handle errors gracefully (e.g., throw an error that error.tsx catches)
    return { error: "Task title is required." };
  }

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description:
      (formData.get("description") as string) || "No description provided.",
    completed: false,
    priority:
      (formData.get("priority") as "Low" | "Medium" | "High") || "Medium",
    dueDate:
      (formData.get("dueDate") as string) ||
      new Date().toISOString().split("T")[0],
  };

  currentMockTasks.push(newTask); // Add to our in-memory "database"

  // Revalidate the /dashboard path to ensure the UI updates with the new task
  // This tells Next.js to clear its cache for this path and refetch data on next request.
  revalidatePath("/dashboard");
  console.log("Task added:", newTask.title);
}

// Server Action to toggle task completion
export async function toggleTaskCompletionAction(
  taskId: string,
  currentCompletedStatus: boolean,
) {
  await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate delay

  const taskIndex = currentMockTasks.findIndex((task) => task.id === taskId);
  if (taskIndex > -1) {
    currentMockTasks[taskIndex].completed = !currentCompletedStatus;
    console.log(
      `Task ${taskId} completion toggled to ${currentMockTasks[taskIndex].completed}`,
    );
    revalidatePath("/dashboard"); // Revalidate to show updated status
  } else {
    console.error(`Task with ID ${taskId} not found.`);
  }
}

// Server Action to delete a task
export async function deleteTaskAction(taskId: string) {
  await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate delay

  const initialLength = currentMockTasks.length;
  currentMockTasks = currentMockTasks.filter((task) => task.id !== taskId);

  if (currentMockTasks.length < initialLength) {
    console.log(`Task ${taskId} deleted.`);
    revalidatePath("/dashboard"); // Revalidate to remove deleted task from UI
  } else {
    console.error(`Task with ID ${taskId} not found for deletion.`);
  }
}
