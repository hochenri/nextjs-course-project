// components/Footer.tsx
// This is a reusable Footer component for the Task Management App.
// It will display copyright information and other relevant links.

// It's a Server Component by default.
export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-6 text-center shadow-inner rounded-t-lg mt-8">
      <div className="container mx-auto">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} My TaskFlow. All rights reserved.
        </p>
        <p className="text-xs mt-2 text-gray-400">
          Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
