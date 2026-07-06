import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditJob = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    position: "",
    type: "Full Time",
    description: "",
    skills: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/job/${id}`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      const job = data.job;

      setFormData({
        title: job.title || "",
        company: job.company?._id || job.company || "",
        location: job.location || "",
        salary: job.salary || "",
        experience: job.experience || "",
        position: job.position || "",
        type: job.jobType || "Full Time",
        description: job.description || "",
        skills: job.requirements
          ? job.requirements.join(", ")
          : "",
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setUpdating(true);

    try {
      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/job/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title: formData.title,
            description: formData.description,
            requirements: formData.skills
              .split(",")
              .map((s) => s.trim()),
            salary: Number(formData.salary),
            location: formData.location,
            jobType: formData.type,
            experience: formData.experience,
            position: Number(formData.position),
            company: formData.company,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      alert("Job updated successfully!");

      navigate("/recruiter/manage-jobs");
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Edit Job
        </h1>

        <p className="text-slate-500 mb-8">
          Update your job details below.
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Job Title"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          <input
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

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

          <div className="grid md:grid-cols-2 gap-6">
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Experience"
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

          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="Number of Positions"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            placeholder="Job Description"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
            required
          />

          <input
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="React, Node, MongoDB"
            className="w-full border border-slate-300 rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            disabled={updating}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            {updating ? "Updating..." : "Update Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditJob;