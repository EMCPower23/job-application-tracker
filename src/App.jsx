import { useState, useEffect } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  const [jobs, setJobs] = useState(() => {
  const savedJobs = localStorage.getItem("jobs");
  return savedJobs ? JSON.parse(savedJobs) : [];
});
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Applied");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}, [jobs]);

  const handleSubmit = (e) => {
  e.preventDefault();

  const newJob = {
    id: Date.now(),
    company: company,
    status: status
  };

  setJobs([...jobs, newJob]);
  setCompany("");
  setStatus("Applied");
};

  const deleteJob = (id) => {
  const updatedJobs = jobs.filter((job) => job.id !== id);
  setJobs(updatedJobs);
};
  return (
  <div className="app-container">
    <h1>Job Application Tracker</h1>

    <p>Total Jobs: {jobs.length}</p>

    <JobForm
      company={company}
      setCompany={setCompany}
      status={status}
      setStatus={setStatus}
      handleSubmit={handleSubmit}
    />

    <div>
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Applied")}>Applied</button>
      <button onClick={() => setFilter("Interview")}>Interview</button>
      <button onClick={() => setFilter("Offer")}>Offer</button>
      <button onClick={() => setFilter("Rejected")}>Rejected</button>
    </div>

    <JobList
      jobs={jobs}
      filter={filter}
      deleteJob={deleteJob}
    />
  </div>
);
}

export default App;