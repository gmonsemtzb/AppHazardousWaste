import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserData {
  uid: string;
  correoElectronico: string;
  nombreCompleto: string;
  departamento: string;
  telefono: string;
  tipoUsuario: string;
}

class AuthService {
  async login(email: string, password: string): Promise<UserData> {
    try {
      console.log('🔐 Intentando login con backend:', email);
      
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      
      console.log('✅ Token recibido del backend');
      
      // Guardar token
      await AsyncStorage.setItem('userToken', token);
      
      return user;
    } catch (error: any) {
      console.error('❌ Error en login:', error.response?.data || error.message);
      const errorMessage = error.response?.data?.message || 'Error al iniciar sesión';
      throw new Error(errorMessage);
    }
  }

  async recuperarContrasena(email: string): Promise<void> {
    try {
      await api.post('/auth/reset-password', { email });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al enviar email';
      throw new Error(errorMessage);
    }
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem('userToken');
  }

  async getCurrentUser(): Promise<UserData | null> {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      return null;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await AsyncStorage.getItem('userToken');
    return !!token;
  }
}

export default new AuthService();