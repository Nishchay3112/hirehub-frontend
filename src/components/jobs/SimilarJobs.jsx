import React, { useEffect, useState } from "react";
import JobCard from "./JobCard";
import Loader from "./common/Loader";

const SimilarJobs = ({ currentJob }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimilarJobs = async () => {
      if (!currentJob) return;

      try {
        setLoading(true);

        const query = new URLSearchParams({
          type: currentJob.type || "",
          experience: currentJob.experience || "",
        }).toString();

        const res = await fetch(
          `https://hirehub-backend-qofn.onrender.com/api/job?${query}`,
          {
            credentials: "include",
          }
        );

        const data = await res.json();

        if (res.ok) {
          // remove current job from similar list
          const filtered = (data.jobs || []).filter(
            (job) => job._id !== currentJob._id
          );

          setJobs(filtered.slice(0, 4)); // show top 4 similar jobs
        } else {
          console.log(data.message || "Failed to fetch similar jobs");
        }
      } catch (err) {
        console.error("Error fetching similar jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSimilarJobs();
  }, [currentJob]);

  if (loading) return <Loader />;

  if (!jobs.length) {
    return (
      <div className="text-slate-500 text-sm">
        No similar jobs found
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Similar Jobs
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default SimilarJobs;