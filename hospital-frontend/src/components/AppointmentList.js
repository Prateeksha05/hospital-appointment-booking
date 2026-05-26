import React, { useEffect, useState } from 'react';
import { appointmentApi } from '../api';

export default function AppointmentList({ navigate }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);

  // Fetch all appointments when the component mounts
  useEffect(() => {
    appointmentApi.getAll()
      .then(res => setAppointments(res.data))
      .catch(() => setError('Could not load appointments. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = (id) => {
    if (!window.confirm('Cancel this appointment?')) return;

    appointmentApi.cancel(id)
      .then(() => {
        // Update status locally — no need to re-fetch the whole list
        setAppointments(prev =>
          prev.map(a => a.id === id ? { ...a, status: 'CANCELLED' } : a)
        );
      })
      .catch(() => alert('Failed to cancel appointment.'));
  };

  if (loading) return <div className="loading">Loading appointments...</div>;
  if (error)   return <div className="error-msg">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h1>All Appointments</h1>
        <button className="btn-primary" onClick={() => navigate('book')}>
          + Book New
        </button>
      </div>

      {appointments.length === 0 ? (
        <div className="empty-state">
          <p>No appointments yet.</p>
          <button className="btn-primary" onClick={() => navigate('book')}>
            Book your first appointment
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Patient Name</th>
                <th>Email</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.patientName}</td>
                  <td>{a.patientEmail}</td>
                  <td>{a.doctor?.name ?? '—'}</td>
                  <td>{a.doctor?.specialization ?? '—'}</td>
                  <td>{a.appointmentDate}</td>
                  <td>
                    <span className={a.status === 'BOOKED' ? 'badge-booked' : 'badge-cancelled'}>
                      {a.status}
                    </span>
                  </td>
                  <td>
                    {a.status === 'BOOKED' ? (
                      <button
                        className="btn-cancel"
                        onClick={() => handleCancel(a.id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
