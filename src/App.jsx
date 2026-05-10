import { Routes, Route } from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'

import Navbar from './components/Navbar'

function App() {

  return (

    <div>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/add-job"
          element={<AddJob />}
        />

      </Routes>

    </div>

  )
}

export default App