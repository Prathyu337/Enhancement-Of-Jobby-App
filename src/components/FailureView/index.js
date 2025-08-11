// src/components/FailureView/index.js
import './index.css'

const FailureView = ({onRetry}) => (
  <div className="failure-view">
    <img
      src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      alt="failure view"
      className="failure-img"
    />
    <p>Something went wrong. Please try again.</p>
    <button type="button" onClick={onRetry} className="retry-button">
      Retry
    </button>
  </div>
)

export default FailureView
