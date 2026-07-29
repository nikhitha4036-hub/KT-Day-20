import { useMemo, useState } from 'react'
import './JobListings.css'

const jobs = [
  { id: 1, title: 'Senior Product Designer', company: 'Atlassian', location: 'Bengaluru, India', type: 'Full-time', level: 'Senior level', category: 'Design', posted: '2d ago', logo: 'A', tone: 'blue' },
  { id: 2, title: 'Frontend Engineer', company: 'Razorpay', location: 'Bengaluru, India', type: 'Full-time', level: 'Mid-Senior level', category: 'Engineering', posted: '3d ago', logo: 'R', tone: 'violet' },
  { id: 3, title: 'Growth Marketing Manager', company: 'Freshworks', location: 'Chennai, India', type: 'Full-time', level: 'Mid-Senior level', category: 'Marketing', posted: '4d ago', logo: 'F', tone: 'green' },
  { id: 4, title: 'People Operations Lead', company: 'Meesho', location: 'Bengaluru, India', type: 'Full-time', level: 'Senior level', category: 'People', posted: '5d ago', logo: 'M', tone: 'orange' },
  { id: 5, title: 'Data Analyst', company: 'Postman', location: 'Remote, India', type: 'Contract', level: 'Entry level', category: 'Data', posted: '1w ago', logo: 'P', tone: 'yellow' },
]

const FilterIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
const SearchIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.7" cy="10.7" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4.3 4.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>

function JobListings() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [saved, setSaved] = useState([])

  const results = useMemo(() => jobs.filter((job) => {
    const matchQuery = `${job.title} ${job.company} ${job.category}`.toLowerCase().includes(query.toLowerCase())
    return matchQuery && (!location || job.location.includes(location)) && (!type || job.type === type)
  }), [query, location, type])

  const clearFilters = () => { setQuery(''); setLocation(''); setType('') }
  const toggleSaved = (id) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])

  return (
    <div className="jobs-page">
      <section className="jobs-hero">
        <div className="hero-content">
          <p className="eyebrow">OPPORTUNITIES, CURATED FOR YOU</p>
          <h1>Find work that<br /><em>moves you forward.</em></h1>
          <p className="hero-copy">Explore handpicked roles at companies that value your ambition, expertise, and potential.</p>
        </div>
        <div className="hero-shape" aria-hidden="true"><div className="circle-one"></div><div className="circle-two"></div><span>✦</span></div>
      </section>

      <section className="jobs-content">
        <div className="search-panel">
          <div className="search-field"><SearchIcon /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Job title, skills, or company" aria-label="Search job title, skills, or company" /></div>
          <div className="select-field"><span className="pin">⌖</span><select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location"><option value="">All locations</option><option value="Bengaluru">Bengaluru</option><option value="Chennai">Chennai</option><option value="Remote">Remote</option></select></div>
          <button className="search-button">Search jobs <span>→</span></button>
        </div>

        <div className="results-layout">
          <aside className="filters">
            <div className="filter-heading"><span><FilterIcon /> Filters</span><button onClick={clearFilters}>Clear all</button></div>
            <div className="filter-group"><h3>Job type</h3>{['Full-time', 'Contract', 'Part-time'].map((item) => <label key={item}><input type="checkbox" checked={type === item} onChange={() => setType(type === item ? '' : item)} /><span>{item}</span></label>)}</div>
            <div className="filter-group"><h3>Experience level</h3>{['Entry level', 'Mid-Senior level', 'Senior level'].map((item) => <label key={item}><input type="checkbox" /><span>{item}</span></label>)}</div>
            <div className="filter-note"><span>✦</span><p>Not seeing the right fit? <a>Share your profile</a> and we'll keep you in mind.</p></div>
          </aside>

          <div className="listings">
            <div className="list-header"><p><strong>{results.length}</strong> roles found <span>•</span> Updated daily</p><button>Sort: Most recent <span>⌄</span></button></div>
            <div className="job-list">
              {results.map((job) => <article className="job-card" key={job.id}>
                <div className={`company-logo ${job.tone}`}>{job.logo}</div>
                <div className="job-details"><div className="job-title-line"><div><h2>{job.title}</h2><p>{job.company}</p></div><button className={saved.includes(job.id) ? 'saved save-button' : 'save-button'} onClick={() => toggleSaved(job.id)} aria-label={`Save ${job.title}`}>♡</button></div><div className="job-meta"><span>⌖ {job.location}</span><span>◷ {job.type}</span><span>{job.level}</span></div></div>
                <div className="posted"><span>{job.posted}</span><button>View role <b>→</b></button></div>
              </article>)}
              {!results.length && <div className="empty-state"><span>⌕</span><h2>No roles match those filters.</h2><button onClick={clearFilters}>Clear filters</button></div>}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default JobListings
