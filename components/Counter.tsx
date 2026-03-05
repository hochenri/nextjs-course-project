// components/Counter.tsx
// This is a Client Component that demonstrates basic interactivity and state management.
"use client"; // This directive marks the component as a Client Component.

import { useState } from "react"; // Import the useState hook

export default function Counter() {
  // Use the useState hook to manage the 'count' state.
  // `count` holds the current value, `setCount` is a function to update it.
  const [count, setCount] = useState(0);

  // Event handler for incrementing the count
  const increment = () => {
    setCount(count + 1);
  };

  // Event handler for decrementing the count
  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        Interactive Counter
      </h3>
      <p className="text-5xl font-extrabold text-blue-600 mb-6">{count}</p>
      <div className="flex space-x-4">
        <button
          onClick={decrement}
          className="px-6 py-3 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition duration-300 transform hover:scale-105"
        >
          Decrement
        </button>
        <button
          onClick={increment}
          className="px-6 py-3 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition duration-300 transform hover:scale-105"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
