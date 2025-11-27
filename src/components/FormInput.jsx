import React from "react";

const FormInput = ({ label, name, textarea, onChange }) => {
  return (
    <div>
      <label className="font-medium">{label}</label>

      {textarea ? (
        <textarea
          name={name}
          className="w-full border rounded-lg p-2 mt-1"
          rows="3"
          onChange={onChange}
        ></textarea>
      ) : (
        <input
          type="text"
          name={name}
          className="w-full border rounded-lg p-2 mt-1"
          onChange={onChange}
        />
      )}
    </div>
  );
};

export default FormInput;
