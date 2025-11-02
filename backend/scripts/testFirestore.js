import { db } from '../src/config/firebase.js';

async function testFirestore() {
  try {
    console.log('🧪 Test 1: Listar colecciones...');
    const collections = await db.listCollections();
    console.log('✅ Colecciones encontradas:', collections.map(c => c.id).join(', '));
    
    console.log('\n🧪 Test 2: Intentar leer colección usuarios...');
    const usuariosRef = db.collection('usuarios');
    
    console.log('🧪 Test 3: Obtener documentos con límite de 5...');
    const snapshot = await usuariosRef.limit(5).get();
    
    console.log(`✅ Documentos encontrados: ${snapshot.size}`);
    
    if (!snapshot.empty) {
      console.log('\n📋 Documentos en usuarios:');
      snapshot.forEach(doc => {
        const data = doc.data();
        console.log(`  - ID: ${doc.id}`);
        console.log(`    Campos:`, Object.keys(data).join(', '));
        if (data.correoElectronico) {
          console.log(`    Email: ${data.correoElectronico}`);
        }
      });
    }
    
    console.log('\n✅ Test completado exitosamente!');
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ Error en test:', error.message);
    console.error('Código:', error.code);
    console.error('Detalles:', error.details);
    
    if (error.code === 5) {
      console.error('\n🔍 Diagnóstico de error NOT_FOUND:');
      console.error('- El proyecto existe: ✅');
      console.error('- Posibles causas:');
      console.error('  1. Firewall/antivirus bloqueando la conexión');
      console.error('  2. Problema de red temporal');
      console.error('  3. Reglas de Firestore muy restrictivas');
    }
    
    process.exit(1);
  }
}

testFirestore();