import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { saveAppliedJob } from "../utils/localStorage";
import type{ JobApplication } from "../interfaces/Application";
import "./ApplyJobPage.css";

const ApplyJobPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [formData, setFormData] = useState<JobApplication>({
    jobId: Number(id),
    name: "",
    email: "",
    education: "",
    experience: "",
    skills: "",
    resumeFileName: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    education: "",
    resume: "",
  });

  const validate = () => {
    const newErrors = { name: "", email: "", education: "", resume: "" };
    let valid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Valid email is required";
      valid = false;
    }

    if (!formData.education.trim()) {
      newErrors.education = "Education is required";
      valid = false;
    }

    if (!resumeFile) {
      newErrors.resume = "Resume file is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    saveAppliedJob({
      ...formData,
      resumeFileName: resumeFile!.name,
    });

    alert("Job applied successfully!");
    navigate("/applied-jobs");
  };

  return (
    <div className="apply-page">
      <div className="apply-card">
        <h1>Apply for Job</h1>
        <p className="subtitle">Fill the form carefully before submitting</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" placeholder="Enter Your Name" onChange={handleChange} />
            <span className="error">{errors.name}</span>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email" placeholder="Valid Email Required" onChange={handleChange} />
            <span className="error">{errors.email}</span>
          </div>
          <div className="form-group">
            <label>Education</label>
            <input name="education" placeholder="Enter Your Degree" onChange={handleChange} />
            <span className="error">{errors.education}</span>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Experience</label>
              <input
                name="experience"
                placeholder="Optional"
                onChange={handleChange}/>
            </div>

            <div className="form-group">
              <label>Skills</label>
              <input
                name="skills"
                placeholder="Comma separated"
                onChange={handleChange}/>
            </div>
          </div>

          <div className="form-group">
            <label>Upload Resume</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}/>
            <span className="error">{errors.resume}</span>
          </div>

          <button type="submit" className="submit-btn">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJobPage;
