// src/components/Jobs/index.js
// src/components/Jobs/index.js
import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import './index.css'
import {employmentTypesList, salaryRangesList} from '../../App'

const Jobs = () => {
  const [profile, setProfile] = useState(null)
  const [jobs, setJobs] = useState([])
  const [searchText, setSearchText] = useState('')
  const [selectedTypes, setSelectedTypes] = useState([])
  const [salaryRange, setSalaryRange] = useState('')
  const [profileStatus, setProfileStatus] = useState('LOADING')
  const [jobsStatus, setJobsStatus] = useState('LOADING')
  const jwtToken = Cookies.get('jwt_token')

  // Fetch profile details
  const getProfile = async () => {
    setProfileStatus('LOADING')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      setProfile(data.profile_details)
      setProfileStatus('SUCCESS')
    } else {
      setProfileStatus('FAILURE')
    }
  }

  // Fetch jobs with filters; safely default to empty strings if filters are not set.
  const getJobs = async () => {
    setJobsStatus('LOADING')
    const types = selectedTypes?.length > 0 ? selectedTypes.join(',') : ''
    const range = salaryRange ? salaryRange : ''
    const url = `https://apis.ccbp.in/jobs?employment_type=${types}&minimum_package=${range}&search=${searchText}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      setJobs(data.jobs)
      setJobsStatus('SUCCESS')
    } else {
      setJobsStatus('FAILURE')
    }
  }

  useEffect(() => {
    getProfile()
    getJobs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Guarded handler for employment type checkbox changes
  const onSelectType = event => {
    if (!event || !event.target) return
    const {value, checked} = event.target
    let updatedTypes = [...selectedTypes]
    if (checked) {
      updatedTypes.push(value)
    } else {
      updatedTypes = updatedTypes.filter(item => item !== value)
    }
    setSelectedTypes(updatedTypes)
  }

  // Guarded handler for salary range radio changes
  const onSelectSalary = event => {
    if (!event || !event.target) return
    setSalaryRange(event.target.value)
  }

  const onSearch = () => {
    getJobs()
  }

  const onRetryJobs = () => {
    getJobs()
  }

  return (
    <>
      <Header />
      <div className="jobs-container">
        {/* Profile Section */}
        <div className="profile-container">
          {profileStatus === 'LOADING' ? (
            <div className="loader-container" data-testid="loader">
              Loading...
            </div>
          ) : profileStatus === 'SUCCESS' ? (
            <div className="profile-details">
              <img src={profile.profile_image_url} alt="profile" className="profile-image" />
              <h2>{profile.name}</h2>
              <p>{profile.short_bio}</p>
            </div>
          ) : (
            <div className="profile-failure">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                alt="failure view"
                className="failure-img"
              />
              <h1>Oops! Something Went Wrong</h1>
              <p>We cannot seem to find the page you are looking for</p>
              <button type="button" onClick={getProfile} className="retry-button">
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Jobs Filters */}
        <div className="jobs-filters">
          <div className="search-container">
            <input
              type="search"
              placeholder="Search"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
            />
            <button type="button" data-testid="searchButton" onClick={onSearch}>
              <BsSearch className="search-icon" />
            </button>
          </div>
          <div className="filter-section">
            <h3>Type of Employment</h3>
            <ul className="employment-types-list">
              {employmentTypesList.map(type => (
                <li key={type.employmentTypeId}>
                  <input
                    type="checkbox"
                    id={type.employmentTypeId}
                    value={type.employmentTypeId}
                    onChange={onSelectType}
                  />
                  <label htmlFor={type.employmentTypeId}>{type.label}</label>
                </li>
              ))}
            </ul>
          </div>
          <div className="filter-section">
            <h3>Salary Range</h3>
            <ul className="salary-range-list">
              {salaryRangesList.map(range => (
                <li key={range.salaryRangeId}>
                  <input
                    type="radio"
                    name="salary"
                    id={range.salaryRangeId}
                    value={range.salaryRangeId}
                    onChange={onSelectSalary}
                  />
                  <label htmlFor={range.salaryRangeId}>{range.label}</label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Jobs List */}
        <div className="jobs-list">
          {jobsStatus === 'LOADING' ? (
            <div className="loader-container" data-testid="loader">
              Loading...
            </div>
          ) : jobsStatus === 'SUCCESS' ? (
            jobs.length > 0 ? (
              <ul className="jobs-items">
                {jobs.map(job => (
                  <li key={job.id} className="job-item">
                    <Link to={`/jobs/${job.id}`} className="job-link">
                      <img src={job.company_logo_url} alt="company logo" className="company-logo" />
                      <div className="job-details">
                        <h2>{job.title}</h2>
                        <h1>Description</h1>
                        <p>{job.job_description}</p>
                        <div className="job-meta">
                          <p>{job.location}</p>
                          <p>{job.employment_type}</p>
                          <p className="job-rating">{job.rating}</p>
                          <p>{job.package_per_annum}</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="no-jobs-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
                  alt="no jobs"
                  className="no-jobs-img"
                />
                <h1>No Jobs Found</h1>
                <p>We could not find any jobs. Try other filters</p>
              </div>
            )
          ) : (
            <div className="jobs-failure">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                alt="failure view"
                className="failure-img"
              />
              <h1>Oops! Something Went Wrong</h1>
              <p>We cannot seem to find the page you are looking for</p>
              <button type="button" onClick={onRetryJobs} className="retry-button">
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Jobs
