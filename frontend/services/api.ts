import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Configurar URL según la plataforma
const getApiUrl = () => {
  if (Platform.OS === 'android') {
    // Primero intenta con localhost (funciona si usaste adb reverse)
    return 'http://localhost:3000/api';
    // Si no funciona, usa: 'http://10.0.2.2:3000/api'
  } else if (Platform.OS === 'ios') {
    return 'http://localhost:3000/api';
  } else if (Platform.OS === 'web') {
    return 'http://localhost:3000/api';
  }
  
  return 'http://localhost:3000/api';
};

const API_URL = getApiUrl();

console.log('🌐 API URL configurada:', API_URL);
console.log('🔧 Platform:', Platform.OS);

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token
api.interceptors.request.use(
  async (config) => {
    const fullUrl = `${config.baseURL ?? ''}${config.url ?? ''}`;
    console.log('📡 Request a:', fullUrl);
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('❌ Error en request:', error);
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response recibida:', response.status);
    return response;
  },
  async (error) => {
    console.error('❌ Error de API:', error.response?.status, error.message);
    
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('userToken');
    }
    return Promise.reject(error);
  }
);

export default api;