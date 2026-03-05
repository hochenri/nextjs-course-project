// components/TaskList.tsx
// This Client Component now uses Server Actions for task mutations (add, toggle, delete).
// It also integrates `useFormStatus` for pending states.
"use client"; // This component remains a Client Component due to state and interactivity.

import { useState, useEffect, FormEvent } from "react";
import { useFormStatus } from "react-dom"; // Import useFormStatus
import {
  addTaskAction,
  toggleTaskCompletionAction,
  deleteTaskAction,
} from "@/app/actions/tasks"; // Import Server Actions

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
}

interface TaskListProps {
  initialTasks: Task[];
}

// Helper component for the form's submit button
// This component must be a Client Component because it uses useFormStatus.
function SubmitButton() {
  const { pending } = useFormStatus(); // Get the pending status of the form

  return (
    <button
      type="submit"
      className="px-6 py-3 bg-blue-600 text-white rounded-md shadow-md hover:bg-blue-700 transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      disabled={pending} // Disable button while pending
    >
      {pending ? "Adding Task..." : "Add Task"}
    </button>
  );
}

export default function TaskList({ initialTasks }: TaskListProps) {
  // We still use useState for the input field value
  const [newTaskTitle, setNewTaskTitle] = useState<string>("");

  // We are no longer managing the `tasks` array locally with `useState` for the main list,
  // as the source of truth will now be the server and data revalidation.
  // The `initialTasks` prop ensures the component renders with the latest data from the server.
  // We will re-render the list naturally when `revalidatePath` in Server Action triggers a refresh.

  // The state for editing/deleting will be handled by re-rendering of the parent.
  // The `initialTasks` prop becomes the source of truth for display.

  // The form's `action` prop will directly invoke the Server Action.
  // We need to clear the input field after successful submission.
  const handleAddTaskFormSubmit = async (event: FormEvent) => {
    event.preventDefault(); // Prevent default browser form submission
    const formData = new FormData(event.currentTarget as HTMLFormElement); // Create FormData from the form

    // Here you can add client-side validation before sending to server
    if (newTaskTitle.trim() === "") {
      console.log("Client-side: Task title cannot be empty.");
      // Display user-friendly error (e.g., using a custom modal/toast)
      return;
    }

    // Call the Server Action
    await addTaskAction(formData);
    setNewTaskTitle(""); // Clear the input field after successful submission
  };

  // Event handler for toggling task completion, directly calls Server Action
  const handleToggleTaskCompletion = async (
    taskId: string,
    currentStatus: boolean,
  ) => {
    await toggleTaskCompletionAction(taskId, currentStatus);
    // UI will revalidate automatically due to revalidatePath in Server Action
  };

  // Event handler for deleting a task, directly calls Server Action
  const handleDeleteTask = async (taskId: string) => {
    // Optional: Add a confirmation dialog here before deleting
    // In a real app, use a custom modal for confirmation, not alert
    if (confirm("Are you sure you want to delete this task?")) {
      await deleteTaskAction(taskId);
      // UI will revalidate automatically due to revalidatePath in Server Action
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <h3 className="text-3xl font-bold text-gray-800 mb-6">Your Tasks</h3>

      {/* Task Input Form - now directly uses a Server Action */}
      <form
        onSubmit={handleAddTaskFormSubmit}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <input
          type="text"
          name="title" // Crucial: name attribute for FormData
          placeholder="Add a new task..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          className="flex-grow p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
        {/* We can add hidden inputs for other properties or prompt user */}
        {/* <input type="hidden" name="description" value="Default description" /> */}
        {/* <input type="hidden" name="priority" value="Medium" /> */}
        {/* <input type="date" name="dueDate" /> */}

        {/* Use the SubmitButton component */}
        <SubmitButton />
      </form>

      {/* Task List - now uses initialTasks from props */}
      {initialTasks.length === 0 ? (
        <p className="text-center text-gray-500 italic">
          No tasks yet. Start adding some!
        </p>
      ) : (
        <ul className="space-y-4">
          {initialTasks.map(
            (
              task, // Render initialTasks directly
            ) => (
              <li
                key={task.id}
                className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-md shadow-sm transition duration-200 hover:bg-gray-100"
              >
                <div className="flex items-start flex-grow">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      handleToggleTaskCompletion(task.id, task.completed)
                    }
                    className="form-checkbox h-5 w-5 text-blue-600 rounded mr-3 mt-1 cursor-pointer flex-shrink-0"
                  />
                  <div className="flex flex-col flex-grow">
                    <span
                      className={`text-lg font-medium ${
                        task.completed
                          ? "line-through text-gray-500"
                          : "text-gray-900"
                      }`}
                    >
                      {task.title}
                    </span>
                    <p className="text-sm text-gray-500 mt-1">
                      Priority:{" "}
                      <span className="font-semibold">{task.priority}</span> |
                      Due: <span className="font-semibold">{task.dueDate}</span>
                    </p>
                    <p className="text-sm text-gray-600 mt-1 italic">
                      {task.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="ml-4 px-3 py-1 bg-red-500 text-white rounded-md text-sm shadow-sm hover:bg-red-600 transition duration-300 flex-shrink-0"
                >
                  Delete
                </button>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  );
}
