import React from "react";

const StatsCard = ({
  label = "Stat",
  value = 0,
  icon = null,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
        <div className="h-8 bg-slate-200 rounded w-1/3"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm">{label}</p>
        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          {value}
        </h2>
      </div>

      {icon && (
        <div className="text-blue-600 text-3xl">
          {icon}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
