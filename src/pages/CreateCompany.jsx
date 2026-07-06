import React, { useState } from "react";

const CreateCompany = () => {
  const [form, setForm] = useState({
    companyName: "",
    email: "",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const res = await fetch(
        "https://hirehub-backend-qofn.onrender.com/api/company/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage("Company registered successfully!");
        setForm({
          companyName: "",
          email: "",
          location: "",
          description: "",
        });
      } else {
        setMessage(data.message || "Failed to register company");
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-8">

        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Register Company
        </h1>

        <p className="text-slate-500 mb-8">
          Add your company details to start posting jobs.
        </p>

        {message && (
          <div className="mb-4 text-sm text-blue-600">
            {message}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>

          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Company name"
            className="w-full border px-4 py-3 rounded-lg"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Company email"
            className="w-full border px-4 py-3 rounded-lg"
          />

          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="w-full border px-4 py-3 rounded-lg"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            rows="5"
            className="w-full border px-4 py-3 rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            {loading ? "Registering..." : "Register Company"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default CreateCompany;