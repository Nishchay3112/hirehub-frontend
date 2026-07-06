import React from "react";
import { Routes,Route} from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Companies from "./pages/Companies";
import CreateCompany from "./pages/CreateCompany";
import PostJob from "./pages/PostJob";
import ManageJob from "./pages/ManageJob";
import Applications from "./pages/Applications";
import StudentDashboard from "./pages/StudentDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import NotFound from "./pages/NotFound";
import EditJob from "./pages/EditJob";

const App = () => {
  return (
    <Routes>
      {/* Layout Wrapper */}
      <Route element={<MainLayout />}>

        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />

        {/* Recruiter */}
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/create-company" element={<CreateCompany />} />
        <Route path="/recruiter/post-job" element={<PostJob />} />
        <Route path="/recruiter/manage-jobs" element={<ManageJob />} />
        
        <Route path="/recruiter/edit-job/:id" element = {< EditJob/>}/>

        {/* Student */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/applications" element={<Applications />} />

        {/* Auth (still inside layout for consistency) */}
        <Route path="/login" element={<Login />} /> 
        {/* done */}
        <Route path="/signup" element={<SignUp />} />
        {/* done */}

      </Route>

      {/* 404 outside layout */}
      <Route path="*" element={<NotFound />} />
      {/* done */}
    </Routes>
  );
};

export default App;