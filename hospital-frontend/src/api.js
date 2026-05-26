import axios from 'axios';

// Base URL for the Spring Boot REST API.
// The "proxy" field in package.json forwards /api/* to http://localhost:8080
// so we don't need to repeat the host here.
const BASE = '/api';

export const appointmentApi = {
  getAll: ()              => axios.get(`${BASE}/appointments`),
  book:   (data)          => axios.post(`${BASE}/appointments`, data),
  cancel: (id)            => axios.put(`${BASE}/appointments/cancel/${id}`),
};

export const doctorApi = {
  getAll: () => axios.get(`${BASE}/doctors`),
};
