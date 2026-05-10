import { useEffect, useState } from 'react'

import JobList from '../components/JobList'

function Dashboard() {

  const [jobs, setJobs] = useState([])

  const [search, setSearch] = useState('')

  useEffect(() => {

    const savedJobs =
      JSON.parse(localStorage.getItem('jobs')) || []

    setJobs(savedJobs)

  }, [])

  const filteredJobs = jobs.filter((job) =>
    job.company
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="container">

      <h1>Dashboard</h1>

      <input
        type="text"
        placeholder="Search company"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <JobList jobs={filteredJobs} />

    </div>
  )
}

export default Dashboard