import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobListPage from "../pages/JobListPage";
import JobDetailsPage from "../pages/JobDetailsPage";
import ApplyJobPage from "../pages/ApplyJobPage";
import AppliedJobsPage from "../pages/AppliedJobsPage";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JobListPage/>}/>
        <Route path="/job/:id" element={<JobDetailsPage/>}/>
        <Route path="/apply/:id" element={<ApplyJobPage/>}/>
        <Route path="/applied-jobs" element={<AppliedJobsPage/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
