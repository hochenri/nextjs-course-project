// app/dashboard/layout.tsx
// This layout specifically applies to the /dashboard route and any of its nested routes.
// Updated to include comprehensive navigation links within the dashboard sidebar.

import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-180px)]">
      {/* Dashboard Sidebar */}
      <aside className="w-full md:w-64 bg-gray-50 p-6 shadow-md rounded-lg md:mr-6 mb-6 md:mb-0">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Dashboard Navigation
        </h3>
        <nav>
          <ul className="space-y-3">
            <li>
              {/* Link to the Dashboard root (All Tasks) */}
              <Link
                href="/dashboard"
                className="block p-3 rounded-md text-blue-600 hover:bg-blue-100 transition duration-200"
              >
                All Tasks
              </Link>
            </li>
            {/* Example link to a dynamic task page (can be removed later once actual tasks are implemented) */}
            <li>
              <Link
                href="/tasks/another-sample-id"
                className="block p-3 rounded-md text-gray-700 hover:bg-gray-200 transition duration-200"
              >
                View Sample Task
              </Link>
            </li>
            <li>
              {/* Link to Settings within the dashboard context */}
              <Link
                href="/dashboard/settings"
                className="block p-3 rounded-md text-gray-700 hover:bg-gray-200 transition duration-200"
              >
                Settings
              </Link>
            </li>
            {/* Optionally, a link to add a new task if we create that page here */}
            {/* <li>
                <Link
                href="/dashboard/add-task"
                className="block p-3 rounded-md text-green-600 hover:bg-green-100 transition duration-200"
                >
                Add New Task
                </Link>
            </li> */}
          </ul>
        </nav>
      </aside>

      {/* Main content area for the dashboard */}
      <section className="flex-grow bg-white p-6 shadow-md rounded-lg">
        {children}
      </section>
    </div>
  );
}
