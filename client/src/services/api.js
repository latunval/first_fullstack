import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true, // important for Sanctum
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include token
apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
 
// Add response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export default {
  // Sanctum auth
  register(data) {
    return apiClient.get('/sanctum/csrf-cookie')
      .then(() => apiClient.post('/api/register', data));
  },
  login(data) {
    return apiClient.get('/sanctum/csrf-cookie')
      .then(() => apiClient.post('/api/login', data))
      .then(response => {
        if (response.data.token) {
          sessionStorage.setItem('auth_token', response.data.token);
          sessionStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response;
      });
  },
  logout() {
    return apiClient.post('/api/logout')
      .then(() => {
        sessionStorage.removeItem('auth_token');
        sessionStorage.removeItem('user');
      });
  },
  getUser() {
    return apiClient.get('/api/user');
  },
  isAuthenticated() {
    return !!sessionStorage.getItem('auth_token');
  },
  getStoredUser() {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Trainee APIs
  getTrainees(params = {}) {
    return apiClient.get('/api/trainees', { params });
  },
  getTraineeById(id) {
    return apiClient.get(`/api/trainees/${id}`);
  },
  createTrainee(data) {
    return apiClient.post('/api/trainees', data);
  },
  updateTrainee(id, data) {
    return apiClient.put(`/api/trainees/${id}`, data);
  },
  deleteTrainee(id) {
    return apiClient.delete(`/api/trainees/${id}`);
  },

  // Training Center APIs
  getTrainingCenters() {
    return apiClient.get('/api/training-centers');
  },

  // Optional fallback if you still want this
  createUser(data) {
    return apiClient.post('/api/user', data);
  },
};
