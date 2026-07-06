import React, { useState } from "react";

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    type: "Full Time",
    position: "", // ✅ added (backend needs this)
    description: "",
    skills: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://hirehub-backend-qofn.onrender.com/api/job/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          requirements: formData.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),

          salary: formData.salary,
          location: formData.location,
          jobType: formData.type, // ✅ FIX: backend expects jobType
          experience: formData.experience,
          position: formData.position, // ✅ FIX: required in backend
          company: formData.company,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to post job");
      }

      alert("Job posted successfully 🚀");

      // reset (unchanged structure)
      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "",
        type: "Full Time",
        position: "",
        description: "",
        skills: "",
      });
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Post a New Job
        </h1>

        <p className="text-slate-500 mb-8">
          Fill in the details below to publish a new job opening.
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Job Title */}
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Job Title"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          {/* Company */}
          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company Name"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          {/* Position (ONLY ADDITION) */}
          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="Position"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          {/* Location + Salary */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />

            <input
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Salary"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Experience + Type */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Experience Required"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            >
              <option>Full Time</option>
              <option>Part Time</option>
              <option>Internship</option>
              <option>Remote</option>
              <option>Hybrid</option>
            </select>
          </div>

          {/* Description */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            placeholder="Job Description"
            className="w-full border border-slate-300 rounded-lg px-4 py-3 resize-none"
            required
          />

          {/* Skills */}
          <input
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="React, Node, MongoDB"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
          >
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;