import React, { useEffect, useState } from "react";
import Loader from "../common/Loader";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

const FeaturedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeaturedJobs = async () => {
      try {
        const res = await fetch("https://hirehub-backend-qofn.onrender.com/api/job", {
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          // take only first 3 as featured jobs
          setJobs((data.jobs || []).slice(0, 3));
        } else {
          console.log(data.message || "Failed to fetch jobs");
        }
      } catch (err) {
        console.error("Error fetching featured jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedJobs();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="py-12 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Featured Jobs
          </h2>

          <button
            onClick={() => navigate("/jobs")}
            className="text-blue-600 font-medium hover:underline"
          >
            View All
          </button>
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition flex flex-col justify-between"
            >
              {/* Top Section */}
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  {job.title}
                </h3>

                <p className="text-slate-600 mt-1 font-medium">
                  {job.company || "Unknown Company"}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-2 text-slate-500 text-sm mt-3">
                  <FaMapMarkerAlt className="text-red-500" />
                  <span>{job.location}</span>
                </div>

                {/* Job Type Badge */}
                <div className="mt-3">
                  <span className="inline-block text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
                    {job.jobType}
                  </span>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => navigate(`/jobs/${job._id}`)}
                className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition active:scale-[0.98]"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedJobs;