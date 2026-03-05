// app/dashboard/page.tsx
// This is the dashboard page, now a Server Component that fetches tasks
// using the `getTasks` Server Action.
// It will pass fetched data to the TaskList Client Component.

import TaskList from "../../components/TaskList"; // Import TaskList
import { getTasks } from "../actions/tasks"; // Import the getTasks Server Action
import { Metadata } from "next";

// Define the type for our fetched tasks (consistent with actions/tasks.ts)
interface FetchedTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
}

export const metadata: Metadata = {
  title: "Dashboard | My TaskFlow",
  description:
    "View and manage all your tasks from your personalized dashboard.",
};

export default async function DashboardPage() {
  let tasks: FetchedTask[] = [];
  let error: string | null = null;

  try {
    // Call the Server Action directly to fetch tasks
    tasks = await getTasks();
  } catch (err) {
    error = err instanceof Error ? err.message : "An unknown error occurred.";
    console.error("Error fetching tasks:", error);
  }

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Dashboard</h2>
      <p className="text-lg text-gray-600 mb-8">
        Manage your tasks efficiently right from here.
      </p>

      {error ? (
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      ) : (
        // Pass the fetched tasks as props to the TaskList Client Component
        <TaskList initialTasks={tasks} />
      )}
    </div>
  );
}
