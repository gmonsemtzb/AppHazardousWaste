import bcrypt from 'bcrypt';

const usuarios = [
  { email: 'gmonsemtzb@gmail.com', password: '123456' },
  { email: '21011175@gmail.com', password: '123456' },
  { email: 'monserrath12martinez@gmail.com', password: '123456' },
  // Agrega todos tus usuarios aquí
];

console.log('🔐 HASHES PARA FIRESTORE\n');
console.log('='.repeat(70));

for (const { email, password } of usuarios) {
  const hashed = await bcrypt.hash(password, 10);
  console.log(`\n📧 ${email}`);
  console.log(`🔑 Contraseña: ${password}`);
  console.log(`📋 Hash:`);
  console.log(hashed);
  console.log('-'.repeat(70));
}

console.log('\n✅ INSTRUCCIONES:');
console.log('1. Ve a Firestore → usuarios → [documento]');
console.log('2. Click en "+ Agregar campo"');
console.log('3. Nombre: contrasena');
console.log('4. Tipo: string');
console.log('5. Valor: [pega el hash completo]');
console.log('6. Guardar\n');