function JobList({ jobs }) {

  if (jobs.length === 0) {
    return <h3>No Jobs Found</h3>
  }

  return (
    <div>

      {jobs.map((job) => (

        <div className="job-card" key={job.id}>

          <h2>{job.company}</h2>

          <p>
            <strong>Position:</strong> {job.position}
          </p>

          <p>
            <strong>Status:</strong> {job.status}
          </p>

        </div>

      ))}

    </div>
  )
}

export default JobList