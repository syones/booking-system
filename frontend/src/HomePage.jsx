import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/services/')
      .then((response) => response.json())
      .then((data) => setServices(data))
      .catch((error) => console.error('Error fetching services:', error));
  }, []);

  return (
    <div className="App">
      <div className="hero">
        <h1>Book Your Next Appointment</h1>
        <p>Quality service, simple booking, no waiting on hold.</p>
        <Link to="/booking" className="hero-button">
          Book Now
        </Link>
      </div>

      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <p>Duration: {service.duration_minutes} minutes</p>
            <p className="price-tag">${service.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;