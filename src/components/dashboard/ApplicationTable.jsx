import React from "react";
import Badge from "./Badge";

const ApplicationTable = ({ applications = [], loading = false }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 text-center text-slate-500">
        Loading applications...
      </div>
    );
  }

  if (!applications.length) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 text-center text-slate-500">
        No applications found.
      </div>
    );
  }

  const getStatusType = (status) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "Shortlisted":
        return "info";
      case "Accepted":
        return "success";
      case "Rejected":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b">
          <tr>
            <th className="p-4">Candidate</th>
            <th className="p-4">Job</th>
            <th className="p-4">Company</th>
            <th className="p-4">Status</th>
            <th className="p-4">Applied On</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app._id} className="border-b hover:bg-slate-50">
              <td className="p-4 font-medium text-slate-800">
                {app.student?.fullName || "N/A"}
              </td>

              <td className="p-4 text-slate-600">
                {app.job?.title || "N/A"}
              </td>

              <td className="p-4 text-slate-600">
                {app.job?.company?.companyName || "N/A"}
              </td>

              <td className="p-4">
                <Badge
                  text={app.status}
                  type={getStatusType(app.status)}
                />
              </td>

              <td className="p-4 text-slate-600">
                {app.createdAt
                  ? new Date(app.createdAt).toLocaleDateString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;