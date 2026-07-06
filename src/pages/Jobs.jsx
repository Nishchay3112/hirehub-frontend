import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";
import { TbMoneybag } from "react-icons/tb";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchJobs = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (search.trim()) params.append("search", search.trim());

      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/job/search?${params.toString()}`,
        { credentials: "include" }
      );

      const data = await res.json();

      if (res.ok) {
        setJobs(data.jobs || []);
      } else {
        console.log(data.message || "Failed to fetch jobs");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Browse Jobs
        </h1>

        <p className="text-slate-500 mb-8">
          Explore the latest job opportunities from top companies.
        </p>

        {/* SEARCH BAR */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-xl shadow-md p-6 mb-8 flex flex-col md:flex-row gap-4"
        >

          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-slate-300 rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
          >
            Search
          </button>
        </form>

        {/* JOB GRID */}
        {jobs.length === 0 ? (
          <div className="text-slate-500 text-center">
            No jobs found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-xl">

            {jobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                onClick={() => navigate(`/jobs/${job._id}`)}
              >

                <div>
                  <h2 className="font-semibold text-slate-800">
                    {job.title}
                  </h2>

                  <p className="text-slate-600 mt-1 font-medium">
                    {job.company?.name || job.company}
                  </p>

                  <div className="mt-3 space-y-2 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-red-500" />
                      <span>{job.location}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <TbMoneybag className="text-yellow-500" />
                      <span>{job.salary || "Not disclosed"}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                      {job.jobType}
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/jobs/${job._id}`);
                  }}
                  className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition text-sm"
                >
                  View Details
                </button>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Jobs;