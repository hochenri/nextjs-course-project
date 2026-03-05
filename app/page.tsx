// app/page.tsx
// This file defines the content for the homepage ('/') of the application.
// Updated to include the Counter Client Component.

import Counter from "../components/Counter"; // Import the Counter component

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-250px)] text-center px-4 py-8 space-y-8">
      <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4 animate-fade-in">
        Welcome to My TaskFlow!
      </h2>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl animate-slide-up">
        Your simple solution for organizing tasks and boosting productivity.
      </p>
      <p className="text-md text-gray-500">
        Get started by logging in or signing up to manage your daily tasks with
        ease.
      </p>

      {/* Add the Counter component here to demonstrate Client Components */}
      <Counter />
    </div>
  );
}
