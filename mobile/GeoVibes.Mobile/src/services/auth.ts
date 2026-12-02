import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

export const login = async (correo: string, password: string) => {
  const response = await api.post('/api/usuarios/login', { correo, password });
  const { token, id, nombreCompleto, rol, correo: correoUsuario } = response.data;

  // Persistir en AsyncStorage (React Native)
  await AsyncStorage.setItem('token', token);
  await AsyncStorage.setItem('usuarioId', id.toString());
  await AsyncStorage.setItem('nombreCompleto', nombreCompleto);
  await AsyncStorage.setItem('rol', rol);
  await AsyncStorage.setItem('correo', correoUsuario || correo);
  await AsyncStorage.setItem('usuario', JSON.stringify(response.data));

  // Persistir en localStorage (Navegador Web)
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem('token', token);
      window.localStorage.setItem('usuarioId', id.toString());
      window.localStorage.setItem('nombreCompleto', nombreCompleto);
      window.localStorage.setItem('rol', rol);
      window.localStorage.setItem('correo', correoUsuario || correo);
      window.localStorage.setItem('usuario', JSON.stringify(response.data));
    } catch (e) {
      console.warn('Error guardando en localStorage:', e);
    }
  }

  return response.data;
};

export const registro = async (
  nombreCompleto: string,
  correo: string,
  paisOrigen: string,
  password: string
) => {
  const response = await api.post('/api/usuarios', {
    nombreCompleto,
    correo,
    paisOrigen,
    password,
  });
  const { token, id, rol } = response.data;

  await AsyncStorage.setItem('token', token);
  await AsyncStorage.setItem('usuarioId', id.toString());
  await AsyncStorage.setItem('nombreCompleto', nombreCompleto);
  await AsyncStorage.setItem('rol', rol);
  await AsyncStorage.setItem('correo', correo);
  await AsyncStorage.setItem('usuario', JSON.stringify(response.data));

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem('token', token);
      window.localStorage.setItem('usuarioId', id.toString());
      window.localStorage.setItem('nombreCompleto', nombreCompleto);
      window.localStorage.setItem('rol', rol);
      window.localStorage.setItem('correo', correo);
      window.localStorage.setItem('usuario', JSON.stringify(response.data));
    } catch (e) {
      console.warn('Error guardando en localStorage:', e);
    }
  }

  return response.data;
};

export const logout = async () => {
  try {
    await AsyncStorage.multiRemove([
      'token',
      'usuarioId',
      'usuario',
      'nombreCompleto',
      'rol',
      'correo',
      'avatarUri',
    ]);
  } catch (e) {
    console.warn('Error limpiando AsyncStorage en logout:', e);
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem('token');
      window.localStorage.removeItem('usuarioId');
      window.localStorage.removeItem('usuario');
      window.localStorage.removeItem('nombreCompleto');
      window.localStorage.removeItem('rol');
      window.localStorage.removeItem('correo');
      window.localStorage.removeItem('avatarUri');
      window.localStorage.clear();
    } catch (e) {
      console.warn('Error limpiando localStorage en logout:', e);
    }
  }
};

export const getToken = async () => {
  let token = await AsyncStorage.getItem('token');
  if (!token && typeof window !== 'undefined' && window.localStorage) {
    token = window.localStorage.getItem('token');
  }
  return token;
};

export const getUsuarioId = async () => {
  let id = await AsyncStorage.getItem('usuarioId');
  if (!id && typeof window !== 'undefined' && window.localStorage) {
    id = window.localStorage.getItem('usuarioId');
  }
  return id ? parseInt(id, 10) : null;
};
