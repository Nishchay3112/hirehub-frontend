import React, { useEffect, useState } from "react";
import Loader from "../components/common/Loader";
import { FaMapMarkerAlt } from "react-icons/fa";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    location: "",
  });

  const [submitting, setSubmitting] = useState(false);

  // FETCH COMPANIES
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
    } catch (err) {
      console.error("Error fetching companies:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE COMPANY (FIXED FOR BACKEND)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("https://hirehub-backend-qofn.onrender.com/api/company/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          companyName: form.name,
          location: form.location,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create company");
      }

      alert("Company created 🚀");

      setForm({ name: "", location: "" });
      setShowForm(false);

      fetchCompanies();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Companies
            </h1>
            <p className="text-slate-500 mt-2">
              Explore companies on the platform.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            + Add Company
          </button>
        </div>

        {/* FORM */}
        {showForm && (
          <div className="bg-white p-6 rounded-xl shadow-md mb-8">
            <h2 className="text-xl font-semibold mb-4">
              Add Company
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full border p-3 rounded-lg"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                  {submitting ? "Adding..." : "Add"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="border px-5 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        )}

        {/* GRID */}
        {companies.length === 0 ? (
          <div className="text-slate-500">
            No companies found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {companies.map((company) => (
              <div
                key={company._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
              >
                {/* FIXED FIELD */}
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl font-bold mb-4">
                  {company.companyName?.charAt(0) || "C"}
                </div>

                <h2 className="text-xl font-semibold text-slate-800">
                  {company.companyName}
                </h2>

                <p className="text-slate-500 mt-1">
                  <FaMapMarkerAlt className="text-red-500" /> {company.location || "Not specified"}
                </p>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Companies;