import React from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  if (!job) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition flex flex-col justify-between">

      {/* Top section */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          {job.title || "N/A"}
        </h2>

        <p className="text-slate-500 mt-1">
          {job.company?.name || job.company || "Unknown Company"}
        </p>

        <p className="text-slate-500 text-sm mt-1">
          <FaMapMarkerAlt className="text-red-500" /> {job.location || "Remote"}
        </p>

        <div className="flex gap-2 mt-3 flex-wrap">
          <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
            {job.type || "Full Time"}
          </span>

          {job.experience && (
            <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
              {job.experience}
            </span>
          )}
        </div>
      </div>

      {/* Bottom section */}
      <div className="mt-5">
        <button
          onClick={() => navigate(`/jobs/${job._id}`)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;