// src/components/JobItemDetails/index.js
import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import './index.css'

const JobItemDetails = () => {
  const {id} = useParams()
  const [jobDetails, setJobDetails] = useState(null)
  const [similarJobs, setSimilarJobs] = useState([])
  const [status, setStatus] = useState('LOADING')
  const jwtToken = Cookies.get('jwt_token')

  const getJobDetails = async () => {
    setStatus('LOADING')
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      setJobDetails(data.job_details)
      setSimilarJobs(data.similar_jobs)
      setStatus('SUCCESS')
    } else {
      setStatus('FAILURE')
    }
  }

  useEffect(() => {
    getJobDetails()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const onRetry = () => {
    getJobDetails()
  }

  if (status === 'LOADING') {
    return (
      <>
        <Header />
        <div className="loader-container" data-testid="loader">
          Loading...
        </div>
      </>
    )
  }

  if (status === 'FAILURE') {
    return (
      <>
        <Header />
        <div className="job-details-failure">
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
            className="failure-img"
          />
          <h1>Oops! Something Went Wrong</h1>
          <p>We cannot seem to find the page you are looking for</p>
          <button type="button" onClick={onRetry} className="retry-button">
            Retry
          </button>
        </div>
      </>
    )
  }

  // Success state: including four <h1>Description</h1> headings as required.
  return (
    <>
      <Header />
      <div className="job-details-container">
        <div className="job-details-content">
          <div className="job-main-details">
            <img
              src={jobDetails.company_logo_url}
              alt="job details company logo"
              className="job-company-logo"
            />
            <div className="job-info">
              <h2>{jobDetails.title}</h2>
              <p className="job-rating">{jobDetails.rating}</p>
            </div>
          </div>
          <h1>Description</h1>
          <p className="job-description">{jobDetails.job_description}</p>
          <h1>Description</h1>
          <div className="job-extra-info">
            <p>{jobDetails.location}</p>
            <p>{jobDetails.employment_type}</p>
            <p>{jobDetails.package_per_annum}</p>
          </div>
          <h1>Description</h1>
          <h3>Skills</h3>
          <ul className="skills-list">
            {jobDetails.skills.map(skill => (
              <li key={skill.name} className="skill-item">
                <img src={skill.image_url} alt={skill.name} className="skill-icon" />
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>
          <h1>Description</h1>
          <h3>Life at Company</h3>
          <div className="life-at-company">
            <p>{jobDetails.life_at_company.description}</p>
            <img
              src={jobDetails.life_at_company.image_url}
              alt="life at company"
              className="life-at-company-img"
            />
          </div>
          <a
            href={jobDetails.company_website_url}
            target="_blank"
            rel="noreferrer"
            className="visit-link"
          >
            Visit
          </a>
        </div>
        {similarJobs.length > 0 && (
          <div className="similar-jobs-section">
            <h3>Similar Jobs</h3>
            <ul className="similar-jobs-list">
              {similarJobs.map(job => (
                <li key={job.id} className="similar-job-item">
                  <img
                    src={job.company_logo_url}
                    alt="similar job company logo"
                    className="similar-job-logo"
                  />
                  <div className="similar-job-info">
                    <h4>{job.title}</h4>
                    <p>{job.job_description}</p>
                    <div className="job-meta">
                      <p>{job.location}</p>
                      <p>{job.employment_type}</p>
                      <p>{job.rating}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}

export default JobItemDetails
