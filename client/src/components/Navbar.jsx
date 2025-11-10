import { Link, useNavigate } from 'react-router-dom'
import { getUser, logout } from '../utils/auth.js'

export default function Navbar() {
  const user = getUser()
  const navigate = useNavigate()
  const onLogout = () => { logout(); navigate('/') }
  return (
    <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
      <div className="container-responsive flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 font-semibold text-lg hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center shadow-md">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <span>HR Connect</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link to="/" className="px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">About</Link>
          {!user && (<>
            <Link to="/hr/login" className="btn-primary text-sm px-4 py-2">Login as HR</Link>
            <Link to="/candidate/login" className="btn-secondary text-sm px-4 py-2">Login as Candidate</Link>
          </>)}
          {user && (
            <>
              <span className="text-slate-600">Welcome, <span className="font-medium">{user.firstName || user.email}</span></span>
              <button onClick={onLogout} className="btn-secondary text-sm px-4 py-2">Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
