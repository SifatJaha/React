import React, { useState } from "react";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";

const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    summary: "",
  });

  return (
    <div className="flex flex-col md:flex-row p-6 gap-6">
      
      {/* LEFT SIDE – FORM */}
      <div className="w-full md:w-1/2 bg-white p-6 rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Resume Builder</h2>
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
      </div>

      {/* RIGHT SIDE – LIVE PREVIEW */}
      <div className="w-full md:w-1/2 bg-gray-100 p-6 rounded-xl shadow-xl">
        <ResumePreview resumeData={resumeData} />
      </div>

    </div>
  );
};

export default ResumeBuilder;
