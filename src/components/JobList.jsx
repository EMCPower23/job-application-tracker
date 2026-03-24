function JobList({ jobs, filter, deleteJob }) {
  return (
    <ul>
      {jobs
        .filter((job) => {
          if (filter === "All") return true;
          return job.status === filter;
        })
        .map((job) => (
          <li key={job.id}>
            {job.company} - {job.status}
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </li>
        ))}
    </ul>
  );
}

export default JobList;