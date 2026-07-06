import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeLink, setResumeLink] = useState("");

  // FETCH JOB
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(
          `https://hirehub-backend-qofn.onrender.com/api/job/${id}`,
          {
            credentials: "include",
          }
        );

        const data = await res.json();

        if (res.ok) {
          setJob(data.job);
        } else {
          console.log(data.message || "Failed to fetch job");
        }
      } catch (err) {
        console.error("Error fetching job:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // APPLY JOB
  const applyJob = async () => {
    try {
      setMessage("");

      if (!resumeLink.trim()) {
        setMessage("Resume link is required.");
        return;
      }

      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/application/apply/${id}`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeLink,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage("Application submitted successfully!");
        setShowResumeModal(false);
        setResumeLink("");
      } else {
        setMessage(data.message || "Failed to apply");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Job not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              {job.title}
            </h1>

            <p className="text-lg text-slate-600 mt-2">
              {job.company?.name || job.company}
            </p>

            <p className="text-slate-500 mt-1">
              <FaMapMarkerAlt className="text-red-500" /> {job.location}
            </p>
          </div>
          <button
            onClick={() => setShowResumeModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
          >
            Apply Now
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className="mt-4 text-blue-600">
            {message}
          </div>
        )}

        {/* Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Salary</p>
            <p className="font-semibold">{job.salary || "Not disclosed"}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Experience</p>
            <p className="font-semibold">{job.experience}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Job Type</p>
            <p className="font-semibold">{job.position}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-500">Openings</p>
            <p className="font-semibold">{job.openings || 1}</p>
          </div>

        </div>

        {/* Description */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-3">
            Job Description
          </h2>

          <p className="text-slate-600 leading-7">
            {job.description}
          </p>
        </div>

        {/* Responsibilities */}
        {job.responsibilities && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-3">
              Responsibilities
            </h2>

            <ul className="list-disc list-inside space-y-2 text-slate-600">
              {job.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Skills */}
        {job.skills && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">
              Required Skills
            </h2>

            <div className="flex flex-wrap gap-3">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Posted */}
        <div className="mt-10 text-slate-500">
          Posted: {job.createdAt
            ? new Date(job.createdAt).toLocaleDateString()
            : "Recently"}
        </div>

      </div>
      {showResumeModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

          <div className="bg-white rounded-xl p-6 w-125">

            <h2 className="text-2xl font-bold mb-4">
              Submit Resume
            </h2>

            <p className="text-slate-500 mb-4">
              Paste your Google Drive / Dropbox / OneDrive resume link.
            </p>

            <input
              type="text"
              value={resumeLink}
              onChange={(e) => setResumeLink(e.target.value)}
              placeholder="https://drive.google.com/..."
              className="w-full border rounded-lg p-3"
            />

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setShowResumeModal(false)}
                className="px-5 py-2 rounded-lg border"
              >
                Cancel
              </button>

              <button
                onClick={applyJob}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
              >
                Submit Application
              </button>

            </div>

          </div>

        </div>
      )}
    </div>
  );
};

export default JobDetails;