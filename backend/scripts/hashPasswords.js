import { db } from '../src/config/firebase.js';
import bcrypt from 'bcrypt';

async function hashExistingPasswords() {
  try {
    const usersSnapshot = await db.collection('usuarios').get();

    for (const doc of usersSnapshot.docs) {
      const userData = doc.data();
      
      // Si la contraseña no está hasheada (longitud < 30)
      if (userData.contrasena && userData.contrasena.length < 30) {
        const hashedPassword = await bcrypt.hash(userData.contrasena, 10);
        
        await db.collection('usuarios').doc(doc.id).update({
          contrasena: hashedPassword
        });
        
        console.log(`✅ Contraseña hasheada para: ${userData.correoElectronico}`);
      }
    }
    
    console.log('✅ Proceso completado');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

hashExistingPasswords();