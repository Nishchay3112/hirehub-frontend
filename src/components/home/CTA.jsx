import React from "react";
import { useNavigate } from "react-router-dom";

const CTA = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-600 py-16 px-6 text-center text-white rounded-xl">
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to find your next opportunity?
        </h2>

        <p className="text-blue-100">
          Join thousands of students and recruiters using HireHub to connect
          talent with opportunity.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <button
            onClick={() => navigate("/jobs")}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition"
          >
            Browse Jobs
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default CTA;