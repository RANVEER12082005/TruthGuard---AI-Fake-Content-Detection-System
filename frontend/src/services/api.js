import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api',
});

API.interceptors.request.use((req) => {
  try {
    const user = localStorage.getItem('truthguard_user');
    if (user) {
      req.headers.Authorization = `Bearer ${JSON.parse(user).token}`;
    }
  } catch (error) {
    localStorage.removeItem('truthguard_user');
  }
  return req;
});

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const detectContent = (data) => API.post('/detection/detect', data);