import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API funcionando correctamente' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error del servidor' });
});

// Iniciar servidor
// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => { // ← Agregado '0.0.0.0'
  console.log('='.repeat(50));
  console.log('🚀 Servidor corriendo en http://localhost:' + PORT);
  console.log('🌐 Accesible desde: http://0.0.0.0:' + PORT);
  console.log('📋 Endpoints disponibles:');
  console.log('   GET  http://localhost:' + PORT + '/api/health');
  console.log('   POST http://localhost:' + PORT + '/api/auth/login');
  console.log('   POST http://localhost:' + PORT + '/api/auth/register');
  console.log('   GET  http://localhost:' + PORT + '/api/auth/me');
  console.log('='.repeat(50));
});