import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../utils/api.js'

export default function CandidateDetail() {
  const { id } = useParams()
  const [candidate, setCandidate] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/hr/candidates/${id}`)
        setCandidate(data.candidate)
      } catch (e) {
        setError(e.response?.data?.message || 'Failed to load candidate')
      }
    })()
  }, [id])

  if (error) return <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">{error}</div>
  if (!candidate) return <div className="text-center py-10"><p className="text-slate-600">Loading candidate...</p></div>

  const p = candidate

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6">
        <Link to="/hr" className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1 mb-4">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
            {(p.user?.firstName?.[0] || p.user?.email?.[0] || '?').toUpperCase()}
          </div>
          <div>
            <h2 className="text-3xl font-bold">{p.user?.firstName || ''} {p.user?.lastName || ''}</h2>
            <p className="text-slate-600">{p.user?.email || ''}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Personal Information
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wide">Date of Birth</label>
              <p className="text-slate-900 font-medium">{p.personal_info?.dob || '-'}</p>
            </div>
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wide">Phone</label>
              <p className="text-slate-900 font-medium">{p.personal_info?.phone || '-'}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-slate-500 uppercase tracking-wide">Address</label>
              <p className="text-slate-900 font-medium">{p.personal_info?.address || '-'}</p>
            </div>
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wide">Aadhaar Number</label>
              <p className="text-slate-900 font-medium font-mono">{p.personal_info?.aadhaar_16_digit || '-'}</p>
            </div>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Education
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wide">Highest Education</label>
              <p className="text-lg font-semibold text-slate-900">{p.education?.highest_education || p.education?.graduation?.status || '10th'}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide">10th School</label>
                <p className="text-slate-900">{p.education?.tenth?.school_name || '-'}</p>
                {p.education?.tenth?.year && <p className="text-sm text-slate-600">Year: {p.education.tenth.year}</p>}
              </div>
              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide">12th School</label>
                <p className="text-slate-900">{p.education?.twelfth?.school_name || '-'}</p>
                {p.education?.twelfth?.year && <p className="text-sm text-slate-600">Year: {p.education.twelfth.year}</p>}
              </div>
              <div>
                <label className="text-xs text-slate-500 uppercase tracking-wide">Graduation Status</label>
                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  {p.education?.graduation?.status || 'No'}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
            <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Experience
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wide">Experience Level</label>
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 mt-1">
                {p.experience?.level || 'Fresher'}
              </span>
            </div>
            {p.experience?.level !== 'Fresher' && (
              <div className="grid md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wide">Company</label>
                  <p className="text-slate-900 font-medium">{p.experience?.company_name || '-'}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wide">Role</label>
                  <p className="text-slate-900 font-medium">{p.experience?.role || '-'}</p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wide">Duration</label>
                  <p className="text-slate-900">{p.experience?.duration || '-'}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs text-slate-500 uppercase tracking-wide">Description</label>
                  <p className="text-slate-900">{p.experience?.description || '-'}</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
