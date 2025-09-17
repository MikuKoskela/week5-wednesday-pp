import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const JobPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const navigate = useNavigate();


  
useEffect(() => {

  const getJob = async() =>{
  try{
    const response = await fetch(`http://localhost:4000/api/jobs/${id}`,{
      method: "GET",
      
      headers: {
        "Content-Type": "application/json",
      },
     
    });
    
    if (!response.ok) {
        throw new Error("Failed to get a job");
    }

    const result = await response.json();
    console.log("Job fetched:", result)
    setJob(result)
  }

  catch{
     console.error("Error getting job:");
  }
  };
    
  getJob()
}, [id]);

  const deleteJob = async() =>{
  try{
    const response = await fetch(`http://localhost:4000/api/jobs/${id}`,{
      method: "DELETE"
 
    });
    if (!response.ok) {
        throw new Error("Failed to delete a job");
    }
    console.log("Job deleted successfully")
    navigate(`/`); 
    alert("Job deleted")
  }

  catch (error){
     console.error("Error deleting a job:", error);
  }
  };


  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="job-details">
      <h2>{job.title}</h2>
      <p>Type: {job.type}</p>
      <p>Description: {job.description}</p>
      <p>Company: {job.company.name}</p>
      <p>Contact Email: {job.company.contactEmail}</p>
      <p>Contact Phone: {job.company.contactPhone}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <p>Posted Date: {job.postedDate}</p>
      <Link to={`/edit-job/${id}`}>
        <button>Edit Job</button>
      </Link>
      <button onClick={deleteJob}>Delete Job</button>
    </div>
  );
};

export default JobPage;
