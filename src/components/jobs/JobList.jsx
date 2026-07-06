import React, { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import Loader from "../components/common/Loader";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    location: "",
    experience: "",
  });

  // FETCH FROM BACKEND
  const fetchJobs = async (customFilters = filters) => {
    try {
      setLoading(true);

      const query = new URLSearchParams(customFilters).toString();

      const res = await fetch(`https://hirehub-backend-qofn.onrender.com/api/job?${query}`, {
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setJobs(data.jobs || []);
      } else {
        console.log(data.message || "Failed to fetch jobs");
      }
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  // INITIAL LOAD
  useEffect(() => {
    fetchJobs();
  }, []);

  // SEARCH
  const handleSearch = (query) => {
    const updated = { ...filters, search: query };
    setFilters(updated);
    fetchJobs(updated);
  };

  // FILTERS
  const handleFilterChange = (newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    fetchJobs(updated);
  };

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Search */}
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="flex flex-col md:flex-row gap-6">

          {/* Sidebar */}
          <FilterSidebar onFilterChange={handleFilterChange} />

          {/* Job Grid */}
          <div className="flex-1">
            {jobs.length === 0 ? (
              <div className="text-slate-500 text-center mt-10">
                No jobs found
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {jobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobList;