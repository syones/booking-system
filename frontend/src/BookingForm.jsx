import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

function BookingForm({ onBookingSuccess }) {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [providers, setProviders] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);

  const [selectedService, setSelectedService] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/services/')
      .then((res) => res.json())
      .then((data) => setServices(data));

    fetch('http://127.0.0.1:8000/api/providers/')
      .then((res) => res.json())
      .then((data) => setProviders(data));

    fetchTimeSlots();
  }, []);

  const fetchTimeSlots = () => {
    fetch('http://127.0.0.1:8000/api/timeslots/')
      .then((res) => res.json())
      .then((data) => setTimeSlots(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const token = localStorage.getItem('access_token');

    const appointmentData = {
      service: selectedService,
      time_slot: selectedTimeSlot,
    };

    fetch('http://127.0.0.1:8000/api/appointments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(appointmentData),
    })
      .then((res) => {
        if (res.ok) {
          setIsError(false);
          setMessage('Appointment booked successfully!');
          setSelectedService('');
          setSelectedProvider('');
          setSelectedTimeSlot('');
          fetchTimeSlots();
          if (onBookingSuccess) onBookingSuccess();
        } else {
          setIsError(true);
          setMessage('Something went wrong. Please try again.');
        }
      })
      .catch(() => {
        setIsError(true);
        setMessage('Error connecting to server.');
      });
  };

  const filteredTimeSlots = timeSlots.filter(
    (slot) => !selectedProvider || slot.provider === parseInt(selectedProvider)
  );

  if (!user) {
    return (
      <div className="booking-form">
        <h2>Book an Appointment</h2>
        <p className="empty-state">Please login or sign up to book an appointment.</p>
      </div>
    );
  }

  return (
    <div className="booking-form">
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit}>
        <label>Service</label>
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          required
        >
          <option value="">-- Select a service --</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} (${service.price})
            </option>
          ))}
        </select>

        <label>Provider</label>
        <select
          value={selectedProvider}
          onChange={(e) => setSelectedProvider(e.target.value)}
          required
        >
          <option value="">-- Select a provider --</option>
          {providers.map((provider) => (
            <option key={provider.id} value={provider.id}>
              {provider.name}
            </option>
          ))}
        </select>

        <label>Time Slot</label>
        <select
          value={selectedTimeSlot}
          onChange={(e) => setSelectedTimeSlot(e.target.value)}
          required
        >
          <option value="">-- Select a time slot --</option>
          {filteredTimeSlots.map((slot) => (
            <option key={slot.id} value={slot.id}>
              {slot.date} {slot.start_time} - {slot.end_time}
            </option>
          ))}
        </select>

        <button type="submit">Book Now</button>
      </form>

      {message && (
        <p className={isError ? 'error-message' : 'message'}>{message}</p>
      )}
    </div>
  );
}

export default BookingForm;