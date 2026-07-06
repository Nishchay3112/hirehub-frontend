import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Aarav Sharma",
      role: "Frontend Developer",
      message:
        "This platform made it super easy to find relevant jobs. The UI is clean and the process is smooth.",
    },
    {
      id: 2,
      name: "Neha Verma",
      role: "Recruiter",
      message:
        "Posting jobs and managing applicants has never been easier. Really efficient system.",
    },
    {
      id: 3,
      name: "Rohit Mehta",
      role: "Full Stack Developer",
      message:
        "I got interview calls within a week. Great platform for freshers and experienced candidates.",
    },
  ];

  return (
    <div className="bg-slate-50 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-slate-800">
          What People Say
        </h2>
        <p className="text-slate-500 mt-2">
          Feedback from students and recruiters
        </p>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl shadow-md p-6 text-left hover:shadow-lg transition"
            >
              <p className="text-slate-600 text-sm italic">
                "{t.message}"
              </p>

              <div className="mt-4">
                <h3 className="font-semibold text-slate-800">
                  {t.name}
                </h3>
                <p className="text-slate-500 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
