import { useParams, Link } from "react-router-dom";
import { jobs } from "../data/Jobs";
import type{ Job } from "../interfaces/Job";
import "./JobDetailsPage.css";

const JobDetailsPage = () => {
  const { id } = useParams<{ id: string }>();

  const job: Job | undefined = jobs.find(
    (job) => job.id === Number(id)
  );

  if (!job) {
    return <h2 className="not-found">Job not found</h2>;
  }

  return (
    <div className="job-details-page">
      <div className="job-summary">
        <h1>{job.title}</h1>
        <p className="company">{job.company}</p>

        <div className="summary-info">
          <span>📍 {job.location}</span>
          <span>💼 {job.jobType}</span>
          <span>💰 ₹ {job.salary}</span>
        </div>

        <Link to={`/apply/${job.id}`} className="apply-btn">
          Apply Now
        </Link>
      </div>

      <div className="job-description">
        <section>
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </section>

        <section>
          <h2>Responsibilities</h2>
          <ul>
            {job.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Requirements</h2>
          <ul>
            {job.requirements.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default JobDetailsPage;
