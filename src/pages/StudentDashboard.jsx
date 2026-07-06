import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    accepted: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      const res = await fetch(
        "https://hirehub-backend-qofn.onrender.com/api/application/student",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      const apps = data.applications || [];

      setStats({
        total: apps.length,
        accepted: apps.filter(
          (app) => app.status === "Accepted"
        ).length,
        rejected: apps.filter(
          (app) => app.status === "Rejected"
        ).length,
      });

    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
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
            Student Dashboard
          </h1>

          <p className="text-slate-500 mt-1">
            Track your job applications and progress
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-slate-500">
              Applications
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {stats.total}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-slate-500">
              Accepted
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {stats.accepted}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-slate-500">
              Rejected
            </p>

            <h2 className="text-3xl font-bold text-red-600 mt-2">
              {stats.rejected}
            </h2>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-1 gap-6">

          <button
            onClick={() => navigate("/applications")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-medium transition"
          >
            View My Applications
          </button>

        </div>

      </div>
    </div>
  );
};

export default StudentDashboard;