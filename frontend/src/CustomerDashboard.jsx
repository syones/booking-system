import { useState, useEffect } from 'react';

function CustomerDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    const token = localStorage.getItem('access_token');
    fetch('http://127.0.0.1:8000/api/appointments/', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAppointments(Array.isArray(data) ? data : []));
  };

  const handleCancel = (appointmentId) => {
    const token = localStorage.getItem('access_token');
    fetch(`http://127.0.0.1:8000/api/appointments/${appointmentId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: 'cancelled' }),
    }).then((res) => {
      if (res.ok) {
        fetchAppointments();
      }
    });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '-';
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedHour = h % 12 === 0 ? 12 : h % 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = a.time_slot_detail?.date || '';
    const dateB = b.time_slot_detail?.date || '';
    return dateA.localeCompare(dateB);
  });

  return (
    <div className="business-dashboard">
      <h2>My Appointments</h2>

      {sortedAppointments.length === 0 ? (
        <p className="empty-state">You haven't booked any appointments yet.</p>
      ) : (
        <div className="appointment-cards">
          {sortedAppointments.map((appt) => (
            <div key={appt.id} className={`appointment-card status-border-${appt.status}`}>
              <div className="appointment-card-header">
                <h3>{appt.service_name}</h3>
                <span className={`status-badge status-${appt.status}`}>
                  {appt.status}
                </span>
              </div>
              <p>{formatDate(appt.time_slot_detail?.date)} at {formatTime(appt.time_slot_detail?.start_time)}</p>

              {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                <button className="cancel-button" onClick={() => handleCancel(appt.id)}>
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomerDashboard;