import React, { useEffect, useState } from "react";
import Loader from "../components/common/Loader";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch(
          "https://hirehub-backend-qofn.onrender.com/api/application/student",
          {
            credentials: "include",
          }
        );

        const data = await res.json();

        if (res.ok) {
          setApplications(data.applications || []);
        } else {
          setError(data.message || "Access denied");
        }
      } catch (err) {
        console.error("Error fetching applications:", err);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Reviewed":
        return "bg-blue-100 text-blue-700";
      case "Accepted":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) return <Loader />;

  // 🔴 ROLE / ACCESS ERROR UI
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
        <div className="bg-white shadow-md rounded-xl p-8 text-center max-w-md">
          <h2 className="text-xl font-bold text-red-600 mb-2">
            Access Denied
          </h2>

          <p className="text-slate-600 mb-4">
            {error}
          </p>

          <p className="text-sm text-slate-500">
            This page is only available for students.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          My Applications
        </h1>

        <p className="text-slate-500 mb-8">
          Track the status of all the jobs you've applied for.
        </p>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">

          {applications.length === 0 ? (
            <div className="p-6 text-slate-500">
              No applications found
            </div>
          ) : (
            <table className="w-full">

              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-left p-4">Company</th>
                  <th className="text-left p-4">Role</th>
                  <th className="text-left p-4">Applied On</th>
                  <th className="text-left p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  <tr
                    key={application._id}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="p-4 font-medium">
                      {application.job?.company || "Unknown"}
                    </td>

                    <td className="p-4">
                      {application.job?.title || "Job"}
                    </td>

                    <td className="p-4 text-slate-600">
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}

        </div>
      </div>
    </div>
  );
};

export default Applications;