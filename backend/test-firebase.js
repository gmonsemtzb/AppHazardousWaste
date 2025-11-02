import { db } from './src/config/firebase.js';

async function testFirebase() {
  try {
    console.log('🧪 Probando conexión a Firebase...');
    
    const usersSnapshot = await db.collection('usuarios').limit(1).get();
    
    console.log('✅ Conexión exitosa!');
    console.log(`📊 Documentos encontrados: ${usersSnapshot.size}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testFirebase();