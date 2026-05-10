import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>

      <h2>Job Tracker</h2>

      <Link to="/">Dashboard</Link>

      <Link to="/add-job">Add Job</Link>

    </nav>
  )
}

export default Navbar