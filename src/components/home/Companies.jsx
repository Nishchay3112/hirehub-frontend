import React, { useEffect, useState } from "react";
import Loader from "../common/Loader";
import { FaMapMarkerAlt } from "react-icons/fa";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await fetch("https://hirehub-backend-qofn.onrender.com/api/company", {
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          setCompanies(data.companies || []);
        } else {
          console.log(data.message || "Failed to fetch companies");
        }
      } catch (error) {
        console.error("Error fetching companies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Companies
          </h1>
          <p className="text-slate-500 mt-1">
            Explore top companies hiring on the platform
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div
              key={company._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-slate-800">
                {company.name}
              </h2>

              <p className="text-slate-500 mt-2">
                <FaMapMarkerAlt className="text-red-500" /> {company.location}
              </p>

              <p className="text-slate-500">
                🏢 {company.industry}
              </p>

              <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                View Jobs
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;