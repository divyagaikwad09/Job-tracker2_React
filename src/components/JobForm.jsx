import { useState } from 'react'

function JobForm() {

  const [company, setCompany] = useState('')

  const [position, setPosition] = useState('')

  const [status, setStatus] = useState('Applied')

  const handleSubmit = (e) => {

    e.preventDefault()

    const newJob = {
      id: Date.now(),
      company,
      position,
      status
    }

    const oldJobs =
      JSON.parse(localStorage.getItem('jobs')) || []

    const updatedJobs = [...oldJobs, newJob]

    localStorage.setItem(
      'jobs',
      JSON.stringify(updatedJobs)
    )

    alert('Job Added')

    setCompany('')
    setPosition('')
    setStatus('Applied')
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Position"
        value={position}
        onChange={(e) => setPosition(e.target.value)}
      />

      <br />
      <br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >

        <option>Applied</option>

        <option>Interview</option>

        <option>Offer</option>

        <option>Rejected</option>

      </select>

      <br />
      <br />

      <button type="submit">
        Add Job
      </button>

    </form>
  )
}

export default JobForm