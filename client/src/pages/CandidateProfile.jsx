import { useEffect, useState } from 'react'
import api from '../utils/api.js'

const levels = ['Fresher','1–2 years','2–4 years','5+ years']
const educationLevels = ['10th', '12th', 'Diploma', 'Graduation', 'Post Graduation', 'PhD']

export default function CandidateProfile() {
  const [profile, setProfile] = useState({
    personal_info: { first_name:'', last_name:'', address:'', phone:'', aadhaar_16_digit:'', dob:'' },
    education: { tenth:{}, twelfth:{}, graduation:{ status:'No' }, highest_education:'10th' },
    experience: { level:'Fresher', company_name:'', role:'', duration:'', description:'' }
  })
  const [msg, setMsg] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => { (async () => {
    try {
      const { data } = await api.get('/candidate/me')
      if (data.profile) setProfile(prev => ({ ...prev, ...data.profile }))
    } catch {}
  })() }, [])

  const onChange = (objPath, value) => {
    setProfile(p => {
      const [k1, k2] = objPath
      return { ...p, [k1]: { ...p[k1], [k2]: value } }
    })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    if (profile.personal_info?.aadhaar_16_digit && String(profile.personal_info.aadhaar_16_digit).length !== 16) {
      setMsg('Aadhaar must be 16 digits')
      return
    }
    try {
      await api.put('/candidate/me', profile)
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (e) {
      setMsg(e.response?.data?.message || 'Save failed')
    }
  }

  const expLevel = profile.experience?.level || 'Fresher'
  const showExp = expLevel !== 'Fresher'

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {showSuccess && (
        <div className="fixed top-20 right-4 bg-green-50 border border-green-200 rounded-xl p-4 shadow-lg animate-fade-in z-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-green-900">Profile Saved!</h4>
              <p className="text-sm text-green-700">Your information has been updated successfully.</p>
            </div>
          </div>
        </div>
      )}
      <h2 className="text-2xl font-bold mb-6">My Profile</h2>
      <form onSubmit={onSubmit} className="space-y-6">
        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Personal Information
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input placeholder="First name" value={profile.personal_info.first_name||''} onChange={e=>onChange(['personal_info','first_name'], e.target.value)} />
            <input placeholder="Last name" value={profile.personal_info.last_name||''} onChange={e=>onChange(['personal_info','last_name'], e.target.value)} />
            <div className="md:col-span-2">
              <label className="text-sm text-slate-600 mb-1 block">Date of Birth</label>
              <input type="date" value={profile.personal_info.dob||''} onChange={e=>onChange(['personal_info','dob'], e.target.value)} className="w-full" />
            </div>
            <textarea placeholder="Address" value={profile.personal_info.address||''} onChange={e=>onChange(['personal_info','address'], e.target.value)} className="md:col-span-2" rows="2" />
            <input type="tel" placeholder="Phone" value={profile.personal_info.phone||''} onChange={e=>onChange(['personal_info','phone'], e.target.value)} />
            <input type="text" placeholder="Aadhaar (16 digits)" value={profile.personal_info.aadhaar_16_digit||''} onChange={e=>onChange(['personal_info','aadhaar_16_digit'], e.target.value)} maxLength="16" />
          </div>
        </section>

        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Education
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Highest Education</label>
              <select value={profile.education?.highest_education||'10th'} onChange={e=>setProfile(p=>({...p, education:{...p.education, highest_education:e.target.value}}))} className="w-full">
                {educationLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-600 mb-1 block">10th School</label>
                <input placeholder="School name" value={profile.education?.tenth?.school_name||''} onChange={e=>setProfile(p=>({...p, education:{...p.education, tenth:{...p.education.tenth, school_name:e.target.value}}}))} />
              </div>
              <div>
                <label className="text-sm text-slate-600 mb-1 block">10th Completion Year</label>
                <input type="date" value={profile.education?.tenth?.year||''} onChange={e=>setProfile(p=>({...p, education:{...p.education, tenth:{...p.education.tenth, year:e.target.value}}}))} />
              </div>
              <div>
                <label className="text-sm text-slate-600 mb-1 block">12th School</label>
                <input placeholder="School name" value={profile.education?.twelfth?.school_name||''} onChange={e=>setProfile(p=>({...p, education:{...p.education, twelfth:{...p.education.twelfth, school_name:e.target.value}}}))} />
              </div>
              <div>
                <label className="text-sm text-slate-600 mb-1 block">12th Completion Year</label>
                <input type="date" value={profile.education?.twelfth?.year||''} onChange={e=>setProfile(p=>({...p, education:{...p.education, twelfth:{...p.education.twelfth, year:e.target.value}}}))} />
              </div>
              <div>
                <label className="text-sm text-slate-600 mb-1 block">Graduation Status</label>
                <select value={profile.education?.graduation?.status||'No'} onChange={e=>setProfile(p=>({...p, education:{...p.education, graduation:{ status:e.target.value }}}))}>
                  <option>Passout</option>
                  <option>Pursuing</option>
                  <option>No</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Experience
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-sm text-slate-600 mb-1 block">Experience Level</label>
              <select value={expLevel} onChange={e=>setProfile(p=>({...p, experience:{...p.experience, level:e.target.value}}))}>
                {levels.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            {showExp && (
              <>
                <input placeholder="Company" value={profile.experience?.company_name||''} onChange={e=>setProfile(p=>({...p, experience:{...p.experience, company_name:e.target.value}}))} />
                <input placeholder="Role" value={profile.experience?.role||''} onChange={e=>setProfile(p=>({...p, experience:{...p.experience, role:e.target.value}}))} />
                <input placeholder="Duration (e.g., 2 years)" value={profile.experience?.duration||''} onChange={e=>setProfile(p=>({...p, experience:{...p.experience, duration:e.target.value}}))} />
                <textarea placeholder="Description" value={profile.experience?.description||''} onChange={e=>setProfile(p=>({...p, experience:{...p.experience, description:e.target.value}}))} className="md:col-span-2" rows="3" />
              </>
            )}
          </div>
        </section>

        {msg && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{msg}</div>}
        <button type="submit" className="btn-primary px-8 py-3">Save Profile</button>
      </form>
    </div>
  )
}
