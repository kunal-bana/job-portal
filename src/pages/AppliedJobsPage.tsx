import { useEffect, useState } from "react";
import { getAppliedJobs } from "../utils/localStorage";
import type { JobApplication } from "../interfaces/Application";
import { jobs } from "../data/Jobs";
import type { Job } from "../interfaces/Job";
import "./AppliedJobsPage.css";
import { Link } from "react-router-dom";

interface AppliedJobWithDetails extends JobApplication {
  job?: Job;
}

const AppliedJobsPage = () => {
  const [appliedJobs, setAppliedJobs] = useState<AppliedJobWithDetails[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    const applications = getAppliedJobs();
    const enriched = applications.map((app) => ({
      ...app,
      job: jobs.find((job) => job.id === app.jobId),
    }));
    setAppliedJobs(enriched);
  }, []);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const paginatedJobs = appliedJobs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(appliedJobs.length / itemsPerPage);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (appliedJobs.length === 0) {
    return (
      <div className="applied-empty">
        <h2>No jobs applied yet</h2>
        <p>Start applying to jobs to see them here.</p>
      </div>
    );
  }

  return (
    <div className="applied-page">
      <div className="applied-header">
      <h1>Applied Jobs</h1>
      <Link to="/" className="back-btn">
      ← Back to Jobs
      </Link>
      </div>
      <div className="applied-grid">
        {paginatedJobs.map((app, index) => (
          <div key={index} className="applied-card">
            <div className="job-section">
              <h3>{app.job?.title}</h3>
              <p className="company">{app.job?.company}</p>

              <div className="job-info">
                <span>📍 {app.job?.location}</span>
                <span>💼 {app.job?.jobType}</span>
              </div>
            </div>
            
            <div className="applicant-section">
              <p><strong>Applicant:</strong> {app.name}</p>
              <p><strong>Email:</strong> {app.email}</p>
              <p><strong>Education:</strong> {app.education}</p>

              {app.resumeFileName && (
                <p className="resume">
                  📄 {app.resumeFileName}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="pagination-btn" 
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}>
            Previous
          </button>
          
          <span className="page-info">
            Page <strong>{currentPage}</strong> of {totalPages}
          </span>

          <button 
            className="pagination-btn" 
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AppliedJobsPage;