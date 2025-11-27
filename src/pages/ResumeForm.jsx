import React from "react";
import FormInput from "../components/FormInput";

const ResumeForm = ({ resumeData, setResumeData }) => {
  
  const handleChange = (e) => {
    setResumeData({ 
      ...resumeData, 
      [e.target.name]: e.target.value 
    });
  };

  return (
    <form className="space-y-4">

      <FormInput label="Full Name" name="name" onChange={handleChange} />
      <FormInput label="Email" name="email" onChange={handleChange} />
      <FormInput label="Phone" name="phone" onChange={handleChange} />

      <FormInput label="Skills (comma separated)" name="skills" onChange={handleChange} />

      <FormInput label="Education" name="education" textarea onChange={handleChange} />

      <FormInput label="Work Experience" name="experience" textarea onChange={handleChange} />

      <FormInput label="Projects" name="projects" textarea onChange={handleChange} />

      <FormInput label="Summary" name="summary" textarea onChange={handleChange} />

    </form>
  );
};

export default ResumeForm;
