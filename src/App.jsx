import React from 'react'
import Card from './components/Card'
import './index.css'

const App = () => {
  const jobs = [
  {
    companyName: "Amazon",
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSObjvUyPT-68_193FOtFD9cQvCSLe_ipoHvw&s",
    jobTitle: "Senior UI/UX Designer",
    posted: "5 days ago",
    jobType: "Part-Time",
    level: "Senior Level",
    salary: "18-24 LPA",
    location: "Mumbai, India"
  },
  {
    companyName: "Google",
    companyLogo: "https://upload.whttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiEndPkpxU-FDOQK0acJ6iuFECTI914xOelQ&sikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    jobTitle: "Frontend Developer",
    posted: "2 days ago",
    jobType: "Full-Time",
    level: "Mid Level",
    salary: "20-30 LPA",
    location: "Bangalore, India"
  },
  {
    companyName: "Microsoft",
    companyLogo: "https://upload.wikhttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShBu0cnozmDr454aSmHhedZltGVgU8fTfZwA&simedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    jobTitle: "Software Engineer",
    posted: "1 week ago",
    jobType: "Full-Time",
    level: "Entry Level",
    salary: "12-18 LPA",
    location: "Hyderabad, India"
  },
  {
    companyName: "Infosys",
    companyLogo: "https://uploadhttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTydQpsrBk6gItfOu27vRnE6seIa-NdSxaNig&s.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
    jobTitle: "Java Developer",
    posted: "3 days ago",
    jobType: "Full-Time",
    level: "Mid Level",
    salary: "6-10 LPA",
    location: "Pune, India"
  },
  {
    companyName: "TCS",
    companyLogo: "https://upload.wihttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvfb46gIr2oHofckSb2V802oDVfCKLnD_BWQ&skimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
    jobTitle: "Backend Developer",
    posted: "6 days ago",
    jobType: "Full-Time",
    level: "Senior Level",
    salary: "10-16 LPA",
    location: "Chennai, India"
  },
  {
    companyName: "Wipro",
    companyLogo: "https://upload.wikimhttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSr33eNYSSVY-JWdxDuYpGsStq-Z44Pf_TbA&sedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
    jobTitle: "React Developer",
    posted: "4 days ago",
    jobType: "Contract",
    level: "Mid Level",
    salary: "8-14 LPA",
    location: "Bangalore, India"
  },
  {
    companyName: "Flipkart",
    companyLogo: "https://upload.wikihttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEMFtV9zw_NIJOhqcq9Kjp3CV0Oi0AgviajQ&smedia.org/wikipedia/commons/0/0b/Flipkart_logo.png",
    jobTitle: "Product Designer",
    posted: "2 weeks ago",
    jobType: "Full-Time",
    level: "Senior Level",
    salary: "15-22 LPA",
    location: "Bangalore, India"
  },
  {
    companyName: "Zomato",
    companyLogo: "https://upload.https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn6042bTX3ve8JD6uWnhH13mkA_RCATF8smg&swikimedia.org/wikipedia/commons/7/75/Zomato_logo.png",
    jobTitle: "UI Designer",
    posted: "1 day ago",
    jobType: "Part-Time",
    level: "Entry Level",
    salary: "5-8 LPA",
    location: "Delhi, India"
  },
  {
    companyName: "Paytm",
    companyLogo: "https://upload.https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpo3vaYhsydHt-JpcF8Ld2WImXZFUOtpkEfw&swikimedia.org/wikipedia/commons/4/42/Paytm_logo.png",
    jobTitle: "Mobile App Developer",
    posted: "3 days ago",
    jobType: "Full-Time",
    level: "Mid Level",
    salary: "10-15 LPA",
    location: "Noida, India"
  },
  {
    companyName: "Swiggy",
    companyLogo: "https://upload.whttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-pk-QMyZRxfbdFkiM7H5Qk4iHHMPlUYLNeA&sikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png",
    jobTitle: "UX Researcher",
    posted: "1 week ago",
    jobType: "Contract",
    level: "Senior Level",
    salary: "14-20 LPA",
    location: "Bangalore, India"
  }
];
console.log(jobs);


  return (
    <div className="job-container">
    {jobs.map(function(elem){
      return <Card companyName={elem.companyName} title={elem.jobTitle} posted={elem.posted} work={elem.jobType} level={elem.level} salary={elem.salary} location={elem.location} companyLogo={elem.companyLogo}/>
    })}
    </div>
  )
}

export default App
