import React from "react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-xl p-10 text-center max-w-md w-full">
        <h1 className="text-7xl font-bold text-blue-600">404</h1>

        <h2 className="text-2xl font-semibold text-slate-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-slate-500 mt-3">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        <button
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          onClick={() => (window.location.href = "/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;