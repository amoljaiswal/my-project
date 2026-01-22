
import React from 'react'

const Card = (props) => {


  
  return (
    <div className="job-card">
      <div className="job-header">
        <div className="company">
          <img
            src={props.companyLogo} alt="company"
          />
          <span>{props.companyName}</span>
        </div>
        <div className="save-btn">Save</div>
      </div>
            
      <h3 className="job-title">{props.title}</h3>
      <p className="posted">{props.posted}</p>

      <div className="tags">
        <span className="tag">{props.work}</span>
        <span className="tag">{props.level}</span>
      </div>

      <div className="job-footer">
        <div>
          <div className="salary">{props.salary}</div>
          <div className="location">{props.location}</div>
        </div>
        <button className="apply-btn">Apply now</button>
      </div>
    </div>
  )
}

export default Card
 