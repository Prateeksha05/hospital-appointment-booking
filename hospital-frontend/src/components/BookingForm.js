import React, { useEffect, useState } from 'react';
import { appointmentApi, doctorApi } from '../api';

const EMPTY_FORM = {
  patientName:     '',
  patientEmail:    '',
  appointmentDate: '',
  doctorId:        '',
};

export default function BookingForm({ navigate }) {
  const [form, setForm]       = useState(EMPTY_FORM);
  const [doctors, setDoctors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]     = useState(null);

  // Load doctor list for the dropdown
  useEffect(() => {
    doctorApi.getAll()
      .then(res => setDoctors(res.data))
      .catch(() => setError('Could not load doctors. Is the backend running?'));
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    appointmentApi.book({
      patientName:     form.patientName,
      patientEmail:    form.patientEmail,
      appointmentDate: form.appointmentDate,
      doctorId:        Number(form.doctorId),
    })
      .then(() => navigate('appointments'))
      .catch(() => {
        setError('Booking failed. Please try again.');
        setSubmitting(false);
      });
  };

  return (
    <div>
      <div className="page-header">
        <h1>Book an Appointment</h1>
      </div>

      <div className="form-card">
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="patientName">Patient Name</label>
            <input
              id="patientName"
              name="patientName"
              type="text"
              placeholder="Enter full name"
              value={form.patientName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="patientEmail">Email</label>
            <input
              id="patientEmail"
              name="patientEmail"
              type="email"
              placeholder="Enter email address"
              value={form.patientEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="appointmentDate">Appointment Date</label>
            <input
              id="appointmentDate"
              name="appointmentDate"
              type="date"
              value={form.appointmentDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}  // no past dates
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="doctorId">Select Doctor</label>
            <select
              id="doctorId"
              name="doctorId"
              value={form.doctorId}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose a doctor --</option>
              {doctors.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} ({doc.specialization})
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('appointments')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
