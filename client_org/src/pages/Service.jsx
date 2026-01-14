import React, { useEffect, useState } from "react";

const Service = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/form/using-service");
        const data = await res.json();
        setServices(data.message);
      } catch (error) {
        console.error(error);
      }
    };

    fetchServices();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Services</h1>

      {services.length === 0 ? (
        <p>No services found</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            marginTop: "1.5rem",
          }}
        >
          {services.map((service) => (
            <div
              key={service._id}
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                borderRadius: "8px",
              }}
            >
              <h3>{service.service}</h3>
              <p>{service.description}</p>
              <p>
                <strong>Price:</strong> {service.price}
              </p>
              <p>
                <strong>Provider:</strong> {service.provider}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Service;
