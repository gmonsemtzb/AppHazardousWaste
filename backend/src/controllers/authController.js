import { db, auth } from '../config/firebase.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario en Firestore
    const usersRef = db.collection('usuarios');
    const snapshot = await usersRef.where('correoElectronico', '==', email).get();

    if (snapshot.empty) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const userDoc = snapshot.docs[0];
    const userData = userDoc.data();

    // Verificar contraseña (asumiendo que está hasheada)
    const isValidPassword = await bcrypt.compare(password, userData.contrasena);

    if (!isValidPassword) {
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    // Generar JWT
    const token = jwt.sign(
      { uid: userDoc.id, email: userData.correoElectronico },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Retornar datos del usuario (sin contraseña)
    const { contrasena, ...userWithoutPassword } = userData;

    res.json({
      token,
      user: {
        uid: userDoc.id,
        ...userWithoutPassword,
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener usuario actual
export const getCurrentUser = async (req, res) => {
  try {
    const userDoc = await db.collection('usuarios').doc(req.userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    const userData = userDoc.data();
    const { contrasena, ...userWithoutPassword } = userData;

    res.json({
      uid: userDoc.id,
      ...userWithoutPassword,
    });
  } catch (error) {
    console.error('Error obteniendo usuario:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Registrar usuario
export const register = async (req, res) => {
  try {
    const { email, password, nombreCompleto, departamento, telefono } = req.body;

    // Verificar si el usuario ya existe
    const existingUser = await db.collection('usuarios')
      .where('correoElectronico', '==', email)
      .get();

    if (!existingUser.empty) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario en Firestore
    const newUser = {
      correoElectronico: email,
      contrasena: hashedPassword,
      nombreCompleto,
      departamento,
      telefono,
      tipoUsuario: 'empleado',
      fechaCreacion: new Date().toISOString(),
    };

    const docRef = await db.collection('usuarios').add(newUser);

    // Generar token
    const token = jwt.sign(
      { uid: docRef.id, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { contrasena, ...userWithoutPassword } = newUser;

    res.status(201).json({
      token,
      user: {
        uid: docRef.id,
        ...userWithoutPassword,
      },
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};