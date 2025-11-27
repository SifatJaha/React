import React from "react";

const ResumePreview = ({ resumeData }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold">{resumeData.name || "Your Name"}</h1>
      <p>{resumeData.email}</p>
      <p>{resumeData.phone}</p>

      <hr className="my-4" />

      <h2 className="text-xl font-semibold">Summary</h2>
      <p>{resumeData.summary}</p>

      <h2 className="text-xl font-semibold mt-4">Skills</h2>
      <p>{resumeData.skills}</p>

      <h2 className="text-xl font-semibold mt-4">Education</h2>
      <p>{resumeData.education}</p>

      <h2 className="text-xl font-semibold mt-4">Experience</h2>
      <p>{resumeData.experience}</p>

      <h2 className="text-xl font-semibold mt-4">Projects</h2>
      <p>{resumeData.projects}</p>
    </div>
  );
};

export default ResumePreview;
