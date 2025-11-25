import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

export const credenciales = {
  users: {
    registered: {
      email: process.env.REGISTERED_USER_EMAIL!,
      password: process.env.REGISTERED_USER_PASSWORD!,
      passwordEncrypted: process.env.REGISTERED_USER_PASSWORD_ENCRYPT!
    }
  }
};