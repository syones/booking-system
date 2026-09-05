import { useState, useEffect } from 'react';

function BusinessDashboard() {
  const [provider, setProvider] = useState(null);
  const [providerName, setProviderName] = useState('');
  const [providerBio, setProviderBio] = useState('');

  const [services, setServices] = useState([]);
  const [serviceName, setServiceName] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [serviceDuration, setServiceDuration] = useState('');
  const [servicePrice, setServicePrice] = useState('');

  const [myTimeSlots, setMyTimeSlots] = useState([]);
  const [slotDate, setSlotDate] = useState('');
  const [slotStart, setSlotStart] = useState('');
  const [slotEnd, setSlotEnd] = useState('');

  const [message, setMessage] = useState('');

  const token = localStorage.getItem('access_token');
  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };

  useEffect(() => {
    fetchMyProvider();
    fetchServices();
  }, []);

  const fetchMyProvider = () => {
    fetch('http://127.0.0.1:8000/api/providers/my_provider/', {
      headers: authHeaders,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setProvider(data);
          setProviderName(data.name);
          setProviderBio(data.bio);
          fetchMyTimeSlots();
        }
      });
  };

  const fetchServices = () => {
    fetch('http://127.0.0.1:8000/api/services/')
      .then((res) => res.json())
      .then((data) => setServices(data));
  };

  const fetchMyTimeSlots = () => {
    fetch('http://127.0.0.1:8000/api/timeslots/?mine=true', {
      headers: authHeaders,
    })
      .then((res) => res.json())
      .then((data) => setMyTimeSlots(data));
  };

  const handleSaveProvider = (e) => {
    e.preventDefault();
    const url = provider
      ? `http://127.0.0.1:8000/api/providers/${provider.id}/`
      : 'http://127.0.0.1:8000/api/providers/';
    const method = provider ? 'PATCH' : 'POST';

    fetch(url, {
      method,
      headers: authHeaders,
      body: JSON.stringify({ name: providerName, bio: providerBio }),
    })
      .then((res) => res.json())
      .then((data) => {
        setProvider(data);
        setMessage('Business profile saved!');
      });
  };

  const handleAddService = (e) => {
    e.preventDefault();

    fetch('http://127.0.0.1:8000/api/services/', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        name: serviceName,
        description: serviceDescription,
        duration_minutes: serviceDuration,
        price: servicePrice,
        is_active: true,
      }),
    })
      .then((res) => res.json())
      .then((newService) => {
        const updatedServiceIds = [...provider.services.map((s) => s.id), newService.id];
        return fetch(`http://127.0.0.1:8000/api/providers/${provider.id}/`, {
          method: 'PATCH',
          headers: authHeaders,
          body: JSON.stringify({ service_ids: updatedServiceIds }),
        });
      })
      .then((res) => res.json())
      .then((data) => {
        setProvider(data);
        setServiceName('');
        setServiceDescription('');
        setServiceDuration('');
        setServicePrice('');
        fetchServices();
        setMessage('Service added!');
      });
  };

  const handleAddTimeSlot = (e) => {
    e.preventDefault();

    fetch('http://127.0.0.1:8000/api/timeslots/', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        date: slotDate,
        start_time: slotStart,
        end_time: slotEnd,
      }),
    })
      .then((res) => {
        if (res.ok) {
          setSlotDate('');
          setSlotStart('');
          setSlotEnd('');
          fetchMyTimeSlots();
          setMessage('Time slot added!');
        }
      });
  };

  return (
    <div className="business-dashboard">
      <h2>My Business Profile</h2>
      <form onSubmit={handleSaveProvider} className="dashboard-form">
        <label>Business Name</label>
        <input
          type="text"
          value={providerName}
          onChange={(e) => setProviderName(e.target.value)}
          required
        />

        <label>Bio / Description</label>
        <textarea
          value={providerBio}
          onChange={(e) => setProviderBio(e.target.value)}
          rows="3"
        />

        <button type="submit">Save Profile</button>
      </form>

      {provider && (
        <>
          <h2>My Services</h2>
          <div className="services-tags">
            {provider.services?.map((s) => (
              <span key={s.id} className="service-tag">
                {s.name} (${s.price})
              </span>
            ))}
          </div>

          <form onSubmit={handleAddService} className="dashboard-form">
            <label>Service Name</label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              required
            />

            <label>Description</label>
            <input
              type="text"
              value={serviceDescription}
              onChange={(e) => setServiceDescription(e.target.value)}
            />

            <label>Duration (minutes)</label>
            <input
              type="number"
              value={serviceDuration}
              onChange={(e) => setServiceDuration(e.target.value)}
              required
            />

            <label>Price ($)</label>
            <input
              type="number"
              step="0.01"
              value={servicePrice}
              onChange={(e) => setServicePrice(e.target.value)}
              required
            />

            <button type="submit">Add Service</button>
          </form>

          <h2>My Time Slots</h2>
          <div className="timeslots-list">
            {myTimeSlots.map((slot) => (
              <div key={slot.id} className={`timeslot-chip ${slot.is_booked ? 'booked' : ''}`}>
                {slot.date} {slot.start_time.slice(0, 5)}-{slot.end_time.slice(0, 5)}
                {slot.is_booked && ' (Booked)'}
              </div>
            ))}
          </div>

          <form onSubmit={handleAddTimeSlot} className="dashboard-form">
            <label>Date</label>
            <input
              type="date"
              value={slotDate}
              onChange={(e) => setSlotDate(e.target.value)}
              required
            />

            <label>Start Time</label>
            <input
              type="time"
              value={slotStart}
              onChange={(e) => setSlotStart(e.target.value)}
              required
            />

            <label>End Time</label>
            <input
              type="time"
              value={slotEnd}
              onChange={(e) => setSlotEnd(e.target.value)}
              required
            />

            <button type="submit">Add Time Slot</button>
          </form>
        </>
      )}

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default BusinessDashboard;