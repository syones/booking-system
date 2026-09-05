import { useState, useEffect } from 'react';

function AdminView({ refreshTrigger }) {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, [refreshTrigger]);

  const fetchAppointments = () => {
    const token = localStorage.getItem('access_token');
    fetch('http://127.0.0.1:8000/api/appointments/', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAppointments(Array.isArray(data) ? data : []));
  };

  const handleStatusChange = (appointmentId, newStatus) => {
    const token = localStorage.getItem('access_token');
    fetch(`http://127.0.0.1:8000/api/appointments/${appointmentId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    }).then((res) => {
      if (res.ok) {
        fetchAppointments();
      }
    });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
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

  const visibleAppointments = appointments.filter(
    (appt) => appt.status !== 'cancelled'
  );

  return (
    <div className="admin-view">
      <h2>All Appointments</h2>

      {visibleAppointments.length === 0 ? (
        <p className="empty-state">No appointments yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleAppointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.customer_name}</td>
                <td>
                  <div className="contact-cell">
                    <span>{appt.customer_email}</span>
                    <span className="phone">{appt.customer_phone}</span>
                  </div>
                </td>
                <td>{appt.service_name}</td>
                <td>{formatDate(appt.time_slot_detail?.date)}</td>
                <td>{formatTime(appt.time_slot_detail?.start_time)}</td>
                <td>
                  <select
                    className={`status-select status-${appt.status}`}
                    value={appt.status}
                    onChange={(e) => handleStatusChange(appt.id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminView;