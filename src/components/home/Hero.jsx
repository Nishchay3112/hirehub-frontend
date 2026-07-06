import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../../assets/images/herophoto.jpg";

const Hero = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("https://hirehub-backend-qofn.onrender.com/me", {
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          setUser(data.user);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="bg-slate-50 py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* Left Content */}
        <div className="flex-1 space-y-6">

          {user && (
            <p className="text-3xl font-medium text-slate-600">
              Welcome {" "}
              <span className="text-blue-600 font-bold">
                {user.fullName}
              </span>
            </p>
          )}

          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
            Find Your Dream Job or Hire Top Talent Easily
          </h1>

          <p className="text-slate-500 text-lg">
            HireHub connects job seekers and recruiters in one simple,
            powerful platform. Apply, post, and manage jobs seamlessly.
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/jobs")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Browse Jobs
            </button>

            {
              user ?
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                  onClick={() => {
                    if (user.role === "recruiter") {
                      navigate('/recruiter/dashboard');
                    }
                    else {
                      navigate('/student/dashboard');
                    }
                  }}>
                  View DashBoard
                </button>
                :
                <button
                  onClick={() => navigate("/signup")}
                  className="border border-slate-300 text-slate-700 hover:bg-slate-100 px-6 py-3 rounded-lg font-medium transition"
                >
                  Get Started
                </button>
            }


          </div>

          <div className="flex gap-6 pt-4 text-sm text-slate-500">
            <div>
              <span className="font-bold text-slate-800">10K+</span> Jobs
            </div>

            <div>
              <span className="font-bold text-slate-800">5K+</span> Companies
            </div>

            <div>
              <span className="font-bold text-slate-800">20K+</span> Users
            </div>
          </div>

        </div>

        {/* Right Visual Block */}
        <div className="flex-1 flex justify-center items-center">
          <div className="w-full max-w-md h-80 overflow-hidden rounded-xl">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;