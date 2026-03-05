// app/layout.tsx
// This is the root layout for the entire Next.js application.
// It defines the <html> and <body> tags and any UI that is shared across all pages.
// Components in this file are Server Components by default.

import "./globals.css"; // Global styles, including Tailwind CSS directives
import { Inter } from "next/font/google"; // Optimizes font loading
import Header from "../components/Header"; // Import the Header component
import Footer from "../components/Footer"; // Import the Footer component
import { ReactNode } from "react";

// Initialize the Inter font with subsetting for performance
const inter = Inter({ subsets: ["latin"] });

// Define metadata for the application (important for SEO)
export const metadata = {
  title: "My TaskFlow - Task Management App",
  description:
    "Organize your life with My TaskFlow, a simple and efficient task management application built with Next.js.",
};

interface RootLayoutProps {
  children: ReactNode;
}

// The RootLayout component wraps all pages in the application.
// It takes `children` as a prop, which represents the content of the current page.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      {/* Apply the Inter font to the body */}
      <body
        className={`${inter.className} flex flex-col min-h-screen bg-gray-100 text-gray-800`}
      >
        {/* Render the Header component */}
        <Header />

        {/* Main content area, which will render the current page's content */}
        {/* Use flex-grow to ensure the main content pushes the footer to the bottom */}
        <main className="flex-grow container mx-auto p-4 md:p-8">
          {children}
        </main>

        {/* Render the Footer component */}
        <Footer />
      </body>
    </html>
  );
}
