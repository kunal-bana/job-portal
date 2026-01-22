import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { jobs } from "../data/Jobs";
import JobCard from "../components/JobCard";
import { getAppliedJobs } from "../utils/localStorage";
import "./JobListPage.css";

const ITEMS_PER_PAGE = 8;

const JobListPage = () => {
  const [search, setSearch] = useState("");
  const [jobType, setJobType] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [appliedCount, setAppliedCount] = useState(0);

  useEffect(() => {
    setAppliedCount(getAppliedJobs().length);
  }, []);

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(search.toLowerCase()) &&
        (jobType ? job.jobType === jobType : true)
    );

    if (sort === "high") result.sort((a, b) => b.salary - a.salary);
    if (sort === "low") result.sort((a, b) => a.salary - b.salary);

    return result;
  }, [search, jobType, sort]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);

  const paginatedJobs = filteredJobs.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setSearch("");
    setJobType("");
    setSort("");
    setPage(1);
  };

  const isFilterActive = search || jobType || sort;

  return (
    <div className="page">
      <header className="header">
        <img id="header-img" src="/ET1.png"></img>
        <h1>Euphoric Job Portal</h1>
      </header>
      <div><p className="para">Find your dream job today</p></div>
      <div className="controls-wrapper">
        <div className="controls">
          <input
            placeholder="Search job title"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}/>

          <select
            value={jobType}
            onChange={(e) => {
              setJobType(e.target.value);
              setPage(1);
            }}>
            <option value="">All Types</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}>
            <option value="">Sort by Salary</option>
            <option value="high">High to Low</option>
            <option value="low">Low to High</option>
          </select>

          {isFilterActive && (
            <button className="clear-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>

        <Link to="/applied-jobs" className="applied-btn">
          Applied Jobs
          {appliedCount > 0 && (
            <span className="badge-count">{appliedCount}</span>
          )}
        </Link>
      </div>
      <div className="job-grid">
        {paginatedJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={page === i + 1 ? "active" : ""}
              onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default JobListPage;
