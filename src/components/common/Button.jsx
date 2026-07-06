import React from "react";

const Button = ({
  text,
  onClick,
  type = "button",
  variant = "primary",
}) => {
  const getStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-blue-600 hover:bg-blue-700 text-white";
      case "secondary":
        return "bg-slate-800 hover:bg-slate-900 text-white";
      case "outline":
        return "border border-slate-300 text-slate-700 hover:bg-slate-100";
      case "danger":
        return "bg-red-600 hover:bg-red-700 text-white";
      default:
        return "bg-blue-600 hover:bg-blue-700 text-white";
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-5 py-2 rounded-lg font-medium transition ${getStyles()}`}
    >
      {text}
    </button>
  );
};

export default Button;