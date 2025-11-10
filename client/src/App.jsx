import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import CandidateProfile from './pages/CandidateProfile.jsx'
import HRDashboard from './pages/HRDashboard.jsx'
import CandidateDetail from './pages/CandidateDetail.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container-responsive py-10">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/hr/login" element={<Login role="hr" />} />
          <Route path="/hr/signup" element={<Signup role="hr" />} />
          <Route path="/candidate/login" element={<Login role="candidate" />} />
          <Route path="/candidate/signup" element={<Signup role="candidate" />} />

          <Route element={<ProtectedRoute allowedRoles={['candidate']} />}> 
            <Route path="/candidate/profile" element={<CandidateProfile />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['hr']} />}> 
            <Route path="/hr" element={<HRDashboard />} />
            <Route path="/hr/candidates/:id" element={<CandidateDetail />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
