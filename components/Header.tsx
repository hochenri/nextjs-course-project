// components/Header.tsx
// This is a reusable Header component for the Task Management App.
// It will display the app title and will eventually hold navigation links.
// Updated to include links for all core routes.

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-lg rounded-b-lg">
      <div className="container mx-auto flex justify-between items-center py-2">
        {/* Application Title - Link to homepage */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-tight hover:text-blue-200 transition duration-300"
        >
          My TaskFlow
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/dashboard"
                className="hover:text-blue-200 transition duration-300"
              >
                Dashboard
              </Link>
            </li>
            {/* We can keep a sample task link for testing dynamic routes */}
            <li>
              <Link
                href="/tasks/sample-task-123"
                className="hover:text-blue-200 transition duration-300"
              >
                Sample Task
              </Link>
            </li>
            <li>
              <Link
                href="/login"
                className="hover:text-blue-200 transition duration-300"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="hover:text-blue-200 transition duration-300"
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
