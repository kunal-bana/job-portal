import type{ Job } from "../interfaces/Job";
import { Link } from "react-router-dom";
import "./JobCard.css";

interface Props {
  job: Job;
}

const JobCard = ({ job }: Props) => {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p className="company">{job.company}</p>

      <div className="info">
        <span>📍{job.location}</span>
        <span> ₹ {job.salary}</span>
      </div>
      
      <span className={`badge ${job.jobType.toLowerCase()}`}>
        {job.jobType}
      </span>

      <div className="actions">
        <Link to={`/job/${job.id}`} className="btn outline">
          View Details
        </Link>
        <Link to={`/apply/${job.id}`} className="btn">
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
