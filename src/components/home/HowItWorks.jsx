import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Create Account",
      desc: "Sign up as a student or recruiter in just a few clicks.",
    },
    {
      id: 2,
      title: "Explore Jobs",
      desc: "Browse jobs, filter by category, and find the right match.",
    },
    {
      id: 3,
      title: "Apply or Post",
      desc: "Apply to jobs or post openings if you're a recruiter.",
    },
    {
      id: 4,
      title: "Get Hired",
      desc: "Connect, interview, and land your dream opportunity.",
    },
  ];

  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-slate-800">
          How It Works
        </h2>
        <p className="text-slate-500 mt-2">
          A simple process to connect talent with opportunity
        </p>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6 mt-10">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-slate-50 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="text-blue-600 font-bold text-xl mb-3">
                {step.id}
              </div>

              <h3 className="font-semibold text-slate-800 mb-2">
                {step.title}
              </h3>

              <p className="text-slate-500 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
