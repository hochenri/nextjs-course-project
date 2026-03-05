// app/api/tasks/route.ts
// This file defines a Next.js Route Handler for the /api/tasks endpoint.
// It simulates fetching tasks from a backend.

import { NextResponse } from "next/server";

// Define a type for our mock task data
interface MockTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "Low" | "Medium" | "High";
  dueDate: string; // YYYY-MM-DD format
}

// Simulate a delay to demonstrate loading states
const simulateDelay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// Hardcoded mock task data
const mockTasks: MockTask[] = [
  {
    id: "task-1",
    title: "Complete Module 5 of Next.js Course",
    description:
      "Understand Server Components, SSR, SSG, and implement data fetching.",
    completed: false,
    priority: "High",
    dueDate: "2025-06-15",
  },
  {
    id: "task-2",
    title: "Refactor TaskList to accept props",
    description:
      "Remove internal state for initial task loading and pass tasks via props.",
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
  {
    id: "task-4",
    title: "Buy groceries",
    description: "Milk, eggs, bread, vegetables, fruits.",
    completed: true,
    priority: "Low",
    dueDate: "2025-06-05",
  },
];

// GET handler for fetching tasks
export async function GET() {
  console.log("Fetching tasks from mock API...");
  await simulateDelay(1500); // Simulate network latency

  return NextResponse.json(mockTasks);
}
