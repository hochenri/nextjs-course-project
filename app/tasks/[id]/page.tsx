export default async function SingleTaskPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params; // Destructure the 'id' from params

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-2xl border border-gray-200">
      <h2 className="text-4xl font-extrabold text-purple-700 mb-4">
        Viewing Task Details
      </h2>
      <p className="text-xl text-gray-800 mb-6">
        You are currently focused on task ID:{" "}
        <span className="font-black text-indigo-800 break-words">{id}</span>
      </p>
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 max-w-lg w-full text-left">
        <h3 className="text-2xl font-bold text-gray-700 mb-3">
          Task Placeholder Title
        </h3>
        <p className="text-gray-600 mb-4">
          This is a placeholder for the task description. In upcoming modules,
          we'll fetch real task data and display all its details here, including
          due dates, priorities, and status.
        </p>
        <ul className="text-sm text-gray-500 space-y-1">
          <li>
            **Status:**{" "}
            <span className="font-semibold text-orange-500">Pending</span>
          </li>
          <li>
            **Due Date:**{" "}
            <span className="font-semibold text-gray-600">N/A</span>
          </li>
          <li>
            **Priority:**{" "}
            <span className="font-semibold text-gray-600">Medium</span>
          </li>
        </ul>
      </div>
      <p className="mt-8 text-md text-gray-500 italic">
        This content is dynamic! The ID in the URL determines what you see here.
      </p>
    </div>
  );
}
