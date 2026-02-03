import axios from 'axios';

// API Base URL
const API_BASE_URL = 'http://localhost:8081/api';

// Axios instance oluştur
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Accept-Language': 'tr-TR'
  },
  timeout: 10000
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // İleride token eklemek için kullanılabilir
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Hata yönetimi
    if (error.response) {
      // Sunucu yanıt verdi ama hata kodu döndürdü
      const errorMessage = error.response.data?.message || 'Bir hata oluştu';
      const validationErrors = error.response.data?.validationErrors || null;
      
      return Promise.reject({
        status: error.response.status,
        message: errorMessage,
        validationErrors: validationErrors,
        data: error.response.data
      });
    } else if (error.request) {
      // İstek yapıldı ama yanıt alınamadı
      return Promise.reject({
        status: 0,
        message: 'Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.',
        validationErrors: null
      });
    } else {
      // İstek oluşturulurken hata oluştu
      return Promise.reject({
        status: 0,
        message: 'Bir hata oluştu. Lütfen tekrar deneyin.',
        validationErrors: null
      });
    }
  }
);

export default api;
