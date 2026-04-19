import React from "react";

function Services({ title, description }) {
  return (
    <div style={{ margin: "10px", padding: "20px", border: "1px solid #ccc" }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Services;