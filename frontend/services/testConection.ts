import api from './api';

export async function testBackendConnection() {
  try {
    console.log('🧪 Probando conexión al backend...');
    const response = await api.get('/health');
    console.log('✅ Conexión exitosa:', response.data);
    return true;
  } catch (error: any) {
    console.error('❌ Error de conexión:', error.message);
    return false;
  }
}