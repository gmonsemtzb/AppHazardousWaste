import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

try {
  const serviceAccount = JSON.parse(
    readFileSync(join(__dirname, '../src/config/serviceAccountKey.json'), 'utf8')
  );
  
  console.log('📋 Información del Service Account:');
  console.log('Project ID:', serviceAccount.project_id);
  console.log('Client Email:', serviceAccount.client_email);
  console.log('Private Key ID:', serviceAccount.private_key_id?.substring(0, 20) + '...');
  
  console.log('\n✅ Verifica que este Project ID sea correcto en:');
  console.log(`https://console.firebase.google.com/project/${serviceAccount.project_id}/firestore`);
  
} catch (error) {
  console.error('❌ Error leyendo serviceAccountKey.json:', error.message);
  
  if (error.code === 'ENOENT') {
    console.error('\n⚠️  El archivo serviceAccountKey.json no existe');
    console.error('Ubicación esperada: backend/src/config/serviceAccountKey.json');
    console.error('\nPasos para solucionarlo:');
    console.error('1. Ve a Firebase Console → Configuración → Cuentas de servicio');
    console.error('2. Click en "Generar nueva clave privada"');
    console.error('3. Guarda el archivo como serviceAccountKey.json');
    console.error('4. Muévelo a: backend/src/config/serviceAccountKey.json');
  }
}