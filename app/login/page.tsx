// app/login/page.tsx
// This file defines the content for the /login route.
// It will eventually host our user login form.

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white shadow-md rounded-lg mx-auto max-w-md">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Login to TaskFlow
      </h2>
      <p className="text-lg text-gray-600 mb-4">
        (Login form will go here in a future module)
      </p>
      <p className="text-sm text-gray-500">
        Don't have an account?{" "}
        <span className="text-blue-600 font-semibold">Sign Up</span>
      </p>
    </div>
  );
}
