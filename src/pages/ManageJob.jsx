import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ManageJob = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        "https://hirehub-backend-qofn.onrender.com/api/job/admin/jobs",
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch jobs");
      }

      setJobs(data.jobs || []);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/job/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setJobs((prev) => prev.filter((job) => job._id !== id));

      alert("Job deleted successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Manage Jobs
            </h1>

            <p className="text-slate-500 mt-2">
              View and manage all your posted jobs.
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/post-job")}
            className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition cursor-pointer"
          >
            + Post New Job
          </button>

        </div>

        {error && (
          <p className="text-red-500 mb-5">{error}</p>
        )}

        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left p-4">Job Title</th>
                <th className="text-left p-4">Company</th>
                <th className="text-left p-4">Location</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Experience</th>
                <th className="text-left p-4">Job Type</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>

            <tbody>

              {jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-6 text-slate-500"
                  >
                    No jobs found
                  </td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr
                    key={job._id}
                    className="border-b hover:bg-slate-50"
                  >

                    <td className="p-4 font-medium">
                      {job.title}
                    </td>

                    <td className="p-4">
                      {job.company}
                    </td>

                    <td className="p-4">
                      {job.location}
                    </td>

                    <td className="p-4">
                      {job.position}
                    </td>

                    <td className="p-4">
                      {job.experience}
                    </td>

                    <td className="p-4">
                      {job.jobType}
                    </td>

                    <td className="p-4 flex gap-2">

                      <button
                        onClick={() =>
                          navigate(`/recruiter/edit-job/${job._id}`)
                        }
                        className="bg-gray-600 hover:bg-gray-800 text-white px-4 py-2 rounded-lg cursor-pointer"
                      >
                        Edit
                      </button>

                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
};

export default ManageJob;