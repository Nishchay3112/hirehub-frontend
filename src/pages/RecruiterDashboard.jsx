import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

const RecruiterDashboard = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [totalApplications, setTotalApplications] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedApplications, setSelectedApplications] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchApplicationsForJob = async (jobId) => {
    try {
      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/application/job/${jobId}`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      if (res.ok) {
        setSelectedApplications(data.applications || []);
        setSelectedJobId(jobId);
        setShowModal(true);
      } else {
        console.log(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      const res = await fetch(
        `https://hirehub-backend-qofn.onrender.com/api/application/status/${applicationId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        // refresh list after update
        setSelectedApplications((prev) =>
          prev.map((app) =>
            app._id === applicationId ? { ...app, status } : app
          )
        );
      } else {
        console.log(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };


  const fetchDashboardData = async () => {
    try {
      const res = await fetch(
        "https://hirehub-backend-qofn.onrender.com/api/job/admin/jobs",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setJobs(data.jobs || []);
      setTotalApplications(data.totalApplications || 0);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500 text-lg">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Recruiter Dashboard
          </h1>

          <p className="text-slate-500 mt-1">
            Manage your jobs and applications
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-slate-500">
              Total Jobs Posted
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {jobs.length}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-slate-500">
              Total Applications
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {totalApplications}
            </h2>
          </div>

        </div>

        {/* Recent Jobs */}
        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-semibold text-slate-800 mb-5">
            Recent Jobs
          </h2>

          {jobs.length === 0 ? (
            <p className="text-slate-500">
              No jobs posted yet.
            </p>
          ) : (
            <div className="space-y-4">

              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-gray-400 transition duration-300 cursor-pointer"
                >

                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">

                    {/* Left */}
                    <div className="flex-1">

                      <h3 className="text-xl font-semibold text-slate-800">
                        {job.title}
                      </h3>

                      <p className="text-blue-600 font-medium mt-1">
                        {job.company}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">

                        <span className="flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm">
                          <FaMapMarkerAlt className="text-red-500" />
                          {job.location}
                        </span>

                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {job.jobType}
                        </span>

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          {job.experience} yrs exp
                        </span>

                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                          {job.position?.toUpperCase()}
                        </span>

                      </div>

                    </div>

                    {/* Right */}
                    <div className="lg:text-right">

                      <p className="text-2xl font-bold text-slate-800">
                        {job.salary}
                      </p>

                      <p className="text-sm text-slate-500">
                        Salary
                      </p>

                      <button
                        onClick={() => fetchApplicationsForJob(job._id)}
                        className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        View Applications
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={() => navigate("/recruiter/create-job")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-medium transition"
          >
            Create Company
          </button>

          <button
            onClick={() => navigate("/recruiter/manage-jobs")}
            className="bg-slate-800 hover:bg-slate-900 text-white py-4 rounded-xl font-medium transition"
          >
            Manage Jobs
          </button>
        </div>

      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-3xl rounded-xl p-6 max-h-[80vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Applications</h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-red-500 font-medium"
              >
                Close
              </button>
            </div>

            {selectedApplications.length === 0 ? (
              <p className="text-slate-500">No applications yet</p>
            ) : (
              <div className="space-y-4">

                {selectedApplications.map((app) => (
                  <div
                    key={app._id}
                    className="border p-4 rounded-lg flex justify-between items-center"
                  >

                    <div>
                      <p className="font-semibold">
                        {app.student?.name || "Student"}
                      </p>

                      <p className="text-sm text-slate-500">
                        {app.student?.email}
                      </p>

                      <a
                        href={app.resumeLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:text-blue-700 "
                      >
                        View Resume
                      </a>

                      <p className="text-xs mt-1">
                        Status: {app.status}
                      </p>
                    </div>

                    <div className="flex gap-2">

                      <button
                        onClick={() => updateStatus(app._id, "Accepted")}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => updateStatus(app._id, "Rejected")}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};

export default RecruiterDashboard;