import React from "react";
import { useLoaderData } from "react-router-dom";

const JobDetails = () => {
  const JobDetails = useLoaderData();

  return (
    <div className="job-details">
      <p>
        <b>Job Title: </b>
        {JobDetails.title}
      </p>
      <p>
        <b>Salary: </b>
        {JobDetails.salary}
      </p>
      <p>
        <b>Job Location: </b>
        {JobDetails.Location}
      </p>
      <p>
        <b>Description: </b>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae omnis
        suscipit officiis ea dolor distinctio incidunt temporibus animi quis
        natus neque excepturi saepe, doloremque tempore vitae provident!
        Repellat, et minus?
      </p>
      <button>Apply Now</button>
    </div>
  );
};

export default JobDetails;

export const jobDetailsLoader = async ({ params }) => {
  const { id } = params;
  const res = await fetch("http://localhost:5000/jobs/" + id);
  return res.json();
};
