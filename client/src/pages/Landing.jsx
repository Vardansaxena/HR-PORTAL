import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="text-center py-20 animate-fade-in">
      <div className="mb-6 inline-block p-3 rounded-2xl bg-gradient-to-br from-blue-50 to-slate-50 border border-slate-200/60">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600 mb-6">
        HR Connect
      </h1>
      <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
        A minimalist HR portal for managing candidate profiles with elegance and simplicity.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link to="/hr/login" className="btn-primary text-base px-8 py-3">Login as HR</Link>
        <Link to="/candidate/login" className="btn-secondary text-base px-8 py-3">Login as Candidate</Link>
      </div>
      <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="card p-6 hover:scale-105">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-4 mx-auto">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="font-semibold mb-2">Secure</h3>
          <p className="text-sm text-slate-600">JWT-based authentication with role management</p>
        </div>
        <div className="card p-6 hover:scale-105">
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-4 mx-auto">
            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="font-semibold mb-2">Fast</h3>
          <p className="text-sm text-slate-600">Lightning-fast performance with modern tech</p>
        </div>
        <div className="card p-6 hover:scale-105">
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center mb-4 mx-auto">
            <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className="font-semibold mb-2">Clean</h3>
          <p className="text-sm text-slate-600">Beautiful, minimal Apple-inspired design</p>
        </div>
      </div>
    </section>
  )
}
