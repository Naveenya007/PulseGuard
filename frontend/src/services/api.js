import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL;
const API_BASE_URL = configuredApiUrl
  ? (/^https?:\/\//i.test(configuredApiUrl) ? configuredApiUrl : `https://${configuredApiUrl}`)
  : (import.meta.env.PROD ? window.location.origin : 'http://localhost:8000');

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. AI Triage & Clinical Queue
export const triageAPI = {
  analyze: async (data) => {
    const response = await client.post('/api/triage/analyze', data);
    return response.data;
  },
  getQueue: async () => {
    const response = await client.get('/api/triage/queue');
    return response.data;
  },
  updateStatus: async (triageId, status) => {
    const response = await client.patch(`/api/triage/queue/${triageId}/status?status=${encodeURIComponent(status)}`);
    return response.data;
  }
};

// 2. Appointments Fast-Track
export const appointmentAPI = {
  create: async (appointmentData) => {
    const response = await client.post('/api/appointments/', appointmentData);
    return response.data;
  },
  list: async () => {
    const response = await client.get('/api/appointments/');
    return response.data;
  },
  getById: async (id) => {
    const response = await client.get(`/api/appointments/${id}`);
    return response.data;
  },
  cancel: async (id) => {
    const response = await client.delete(`/api/appointments/${id}`);
    return response.data;
  }
};

// 3. Doctors & Specialists Directory
export const doctorAPI = {
  getAll: async (department = null) => {
    const params = department && department !== 'all' ? { department } : {};
    const response = await client.get('/api/doctors/', { params });
    return response.data;
  },
  getById: async (id) => {
    const response = await client.get(`/api/doctors/${id}`);
    return response.data;
  },
  toggleDuty: async (id) => {
    const response = await client.patch(`/api/doctors/${id}/toggle-duty`);
    return response.data;
  }
};

// 4. Patients & Live Vitals
export const patientAPI = {
  login: async (credentials) => {
    const response = await client.post('/api/patients/login', credentials);
    return response.data;
  },
  register: async (patientData) => {
    const response = await client.post('/api/patients/register', patientData);
    return response.data;
  },
  getByMrn: async (mrn) => {
    const response = await client.get(`/api/patients/${mrn}`);
    return response.data;
  },
  updateVitals: async (mrn, vitals) => {
    const response = await client.patch(`/api/patients/${mrn}/vitals`, vitals);
    return response.data;
  }
};

// 5. Diagnostic Lab Analyzer
export const labAPI = {
  analyzeAndSave: async (reportData) => {
    const response = await client.post('/api/labs/analyze', reportData);
    return response.data;
  },
  getAll: async () => {
    const response = await client.get('/api/labs/');
    return response.data;
  }
};

// 6. Emergency Dispatch
export const emergencyAPI = {
  dispatch: async (alertData) => {
    const response = await client.post('/api/emergency/dispatch', alertData);
    return response.data;
  },
  getIncidents: async () => {
    const response = await client.get('/api/emergency/incidents');
    return response.data;
  }
};

export default client;
