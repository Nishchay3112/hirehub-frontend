import React from "react";
import Badge from "./Badge";

const RecentApplication = ({ applications = [], loading = false }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 text-slate-500">
        Loading recent applications...
      </div>
    );
  }

  if (!applications.length) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 text-slate-500">
        No recent applications.
      </div>
    );
  }

  const getStatusType = (status) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "Shortlisted":
        return "info";
      case "Interview":
        return "success";
      case "Rejected":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Recent Applications
      </h2>

      <div className="space-y-4">
        {applications.slice(0, 5).map((app) => (
          <div
            key={app._id}
            className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-3"
          >
            <div>
              <h3 className="font-medium text-slate-800">
                {app.job?.title || "N/A"}
              </h3>

              <p className="text-sm text-slate-500">
                {app.job?.company?.companyName || "N/A"}
              </p>
            </div>

            <div className="mt-2 md:mt-0">
              <Badge
                text={app.status}
                type={getStatusType(app.status)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentApplication;