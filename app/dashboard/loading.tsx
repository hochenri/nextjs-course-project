// app/dashboard/loading.tsx
// This file defines the loading UI for the /dashboard route segment.
// It will be displayed automatically while data is being fetched for page.tsx.

import React from "react";

export default function DashboardLoading() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg border border-gray-200 animate-pulse">
      <h2 className="text-3xl font-bold text-gray-400 mb-6">
        Loading Your Dashboard...
      </h2>
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>

      <div className="w-full max-w-2xl mx-auto space-y-4">
        {/* Skeleton for task input form */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="h-12 bg-gray-200 rounded-md flex-grow"></div>
          <div className="h-12 w-32 bg-gray-300 rounded-md"></div>
        </div>

        {/* Skeletons for individual tasks */}
        {[...Array(3)].map(
          (
            _,
            i, // Render 3 skeleton items
          ) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 bg-gray-100 border border-gray-200 rounded-md shadow-sm"
            >
              <div className="flex items-start flex-grow">
                <div className="h-5 w-5 bg-gray-300 rounded-full mr-3 mt-1"></div>
                <div className="flex flex-col flex-grow">
                  <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="ml-4 h-8 w-16 bg-gray-300 rounded-md"></div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
