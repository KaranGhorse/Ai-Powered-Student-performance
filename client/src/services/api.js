import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Student endpoints
export const studentAPI = {
  addStudent: (data) => api.post('/students', data),
  getStudents: () => api.get('/students'),
  getStudentById: (id) => api.get(`/students/${id}`),
  deleteStudent: (id) => api.delete(`/students/${id}`),
};

// Performance endpoints
export const performanceAPI = {
  addMarks: (data) => api.post('/performance/marks', data),
  addAttendance: (data) => api.post('/performance/attendance', data),
  addAssignment: (data) => api.post('/performance/assignment', data),
  getPerformance: (studentId) => api.get(`/performance/${studentId}`),
  predictPerformance: (studentId) => api.post(`/performance/${studentId}/predict`),
};

export default api;
