import React, { useState } from "react";

const FilterSidebar = ({ onFilterChange = () => { } }) => {
  const [filters, setFilters] = useState({
    type: "",
    location: "",
    experience: "",
  });

  const handleChange = (field, value) => {
    const updated = { ...filters, [field]: value };
    setFilters(updated);
    onFilterChange(updated);
  };

  const clearFilters = () => {
    const reset = {
      type: "",
      location: "",
      experience: "",
    };
    setFilters(reset);
    onFilterChange(reset);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md space-y-6 w-full md:w-64">
      {/* Title */}
      <h2 className="text-lg font-semibold text-slate-800">
        Filters
      </h2>

      {/* Job Type */}
      <div>
        <label className="text-sm text-slate-600">Job Type</label>
        <select
          value={filters.type}
          onChange={(e) => handleChange("type", e.target.value)}
          className="w-full mt-1 border rounded-lg px-3 py-2"
        >
          <option value="">All</option>
          <option value="Full Time">Full Time</option>
          <option value="Part Time">Part Time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {/* Location */}
      <div>
        <label className="text-sm text-slate-600">Location</label>
        <input
          type="text"
          value={filters.location}
          onChange={(e) => handleChange("location", e.target.value)}
          placeholder="e.g. Bangalore"
          className="w-full mt-1 border rounded-lg px-3 py-2"
        />
      </div>

      {/* Experience */}
      <div>
        <label className="text-sm text-slate-600">Experience</label>
        <select
          value={filters.experience}
          onChange={(e) => handleChange("experience", e.target.value)}
          className="w-full mt-1 border rounded-lg px-3 py-2"
        >
          <option value="">All</option>
          <option value="Fresher">Fresher</option>
          <option value="1-3">1-3 Years</option>
          <option value="3-5">3-5 Years</option>
          <option value="5+">5+ Years</option>
        </select>
      </div>

      {/* Clear */}
      <button
        onClick={clearFilters}
        className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg transition"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
