import React from "react";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  const reportProblem = () => {
    // you can handle reporting logic here
    alert("Report submitted!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Error 404: Page Not Found</h1>
      <button onClick={goHome} style={{ margin: "10px", padding: "10px 20px" }}>
        Return Home
      </button>
      <button
        onClick={reportProblem}
        style={{ margin: "10px", padding: "10px 20px" }}
      >
        Report Problem
      </button>
    </div>
  );
};

export default ErrorPage;
