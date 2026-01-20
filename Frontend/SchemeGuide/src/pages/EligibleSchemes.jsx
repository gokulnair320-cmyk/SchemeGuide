import { useLocation, Link } from "react-router-dom";
import "./EligibleSchemes.css";

function EligibleSchemes() {
  const location = useLocation();

  // Safely read schemes from navigation state
  const eligibleSchemes =
    location.state?.eligibleSchemes || [];

  return (
    <div className="eligible-schemes-wrapper">

      <div className="eligible-schemes-page">
        <div className="schemes-container">
          <Link to="/check-eligibility" className="back-link">
            ← Back to Eligibility Check
          </Link>

          <h1 className="schemes-heading">
            Schemes You're Eligible For
          </h1>

          {eligibleSchemes.length === 0 ? (
            <div className="no-schemes">
              <div className="no-schemes-icon">📋</div>
              <p>No schemes matched your profile.</p>
              <Link to="/check-eligibility" className="retry-button">
                Try Again
              </Link>
            </div>
          ) : (
            <>
              <p className="schemes-count">
                Found {eligibleSchemes.length} scheme
                {eligibleSchemes.length !== 1 ? "s" : ""} matching your profile
              </p>

              <div className="schemes-grid">
                {eligibleSchemes.map((scheme, index) => (
                  <div key={index} className="scheme-card">
                    <div className="scheme-header">
                      <span
                        className={`scheme-level ${scheme.level?.toLowerCase()}`}
                      >
                        {scheme.level}
                      </span>

                      <span className="scheme-state">
                        {scheme.state}
                      </span>
                    </div>

                    <h3 className="scheme-name">
                      {scheme.name}
                    </h3>

                    <a
                      href={scheme.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="view-details-button"
                    >
                      View Details →
                    </a>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default EligibleSchemes;
