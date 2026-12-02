import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert,
  Image,
  Platform,
  Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from '../../services/auth';
import { useAjustes } from '../../context/AjustesContext';

export default function PerfilScreen() {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [rol, setRol] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [modalFotoVisible, setModalFotoVisible] = useState(false);
  const { t } = useAjustes();

  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [])
  );

  const cargarDatos = async () => {
    const nombre = await AsyncStorage.getItem('nombreCompleto');
    const email = await AsyncStorage.getItem('correo');
    const role = await AsyncStorage.getItem('rol');
    const avatar = await AsyncStorage.getItem('avatarUri');

    setNombreCompleto(nombre || 'Usuario');
    setCorreo(email || 'correo@geovibes.com');
    setRol(role || 'Usuario');
    setAvatarUri(avatar);
  };

  const cerrarSesionWeb = () => {
    console.log('EJECUTANDO CIERRE DE SESION');
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.clear();
      } catch (e) {}
      try {
        window.sessionStorage.clear();
      } catch (e) {}
    }
    AsyncStorage.clear().catch(() => {});
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    } else {
      router.replace('/login');
    }
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      cerrarSesionWeb();
      return;
    }

    Alert.alert(
      t('cerrarSesion'),
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: t('cerrarSesion'),
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (err) {
              console.warn('Error en logout:', err);
            }
            try {
              await AsyncStorage.clear();
            } catch (e) {
              console.warn('Error al limpiar AsyncStorage:', e);
            }
            setNombreCompleto('');
            setCorreo('');
            setRol('');
            setAvatarUri(null);
            router.replace('/login');
          },
        },
      ]
    );
  };

  return (
    <LinearGradient colors={['#0072CE', '#0096E6']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.title}>{t('miPerfil')}</Text>
        </View>

        <View style={styles.profileCard}>
          <TouchableOpacity
            style={[
              styles.avatar,
              avatarUri && Platform.OS === 'web' && ({ cursor: 'pointer' } as any),
            ]}
            onPress={() => {
              if (avatarUri) setModalFotoVisible(true);
            }}
            activeOpacity={avatarUri ? 0.8 : 1}
          >
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>
                {nombreCompleto.charAt(0).toUpperCase()}
              </Text>
            )}
          </TouchableOpacity>

          <Text style={styles.name}>{nombreCompleto}</Text>
          <Text style={styles.email}>{correo}</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>
              {rol === 'Admin' ? <><FontAwesome5 name="crown" size={12} color="#0072CE" /> {t('administrador')}</> : <><FontAwesome5 name="suitcase" size={12} color="#0072CE" /> {t('viajero')}</>}
            </Text>
          </View>
        </View>

        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.option} onPress={() => router.push('/editar-perfil')}>
            <FontAwesome5 name="user-edit" size={24} color="#FFFFFF" style={styles.optionIcon} />
            <Text style={styles.optionText}>Editar Perfil</Text>
          </TouchableOpacity>
          {rol === 'Admin' && (
            <TouchableOpacity style={styles.option}>
              <FontAwesome5 name="cog" size={24} color="#FFFFFF" style={styles.optionIcon} />
              <Text style={styles.optionText}>{t('panelAdmin')}</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.option} onPress={() => router.push('/ajustes')}>
            <FontAwesome5 name="cog" size={24} color="#FFFFFF" style={styles.optionIcon} />
            <Text style={styles.optionText}>{t('ajustes')}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.logoutButton,
            Platform.OS === 'web' && ({ cursor: 'pointer', zIndex: 9999, position: 'relative' } as any),
          ]}
          onPress={() => {
            if (Platform.OS === 'web') {
              cerrarSesionWeb();
            } else {
              handleLogout();
            }
          }}
        >
          <Text style={styles.logoutText}><FontAwesome5 name="sign-out-alt" size={18} color="#FFFFFF" /> {t('cerrarSesion')}</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Modal visor de foto ampliada */}
      <Modal
        visible={modalFotoVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalFotoVisible(false)}
      >
        <TouchableOpacity
          style={styles.fotoModalOverlay}
          activeOpacity={1}
          onPress={() => setModalFotoVisible(false)}
        >
          <View style={styles.fotoModalCard}>
            <TouchableOpacity
              style={styles.fotoModalCloseBtn}
              onPress={() => setModalFotoVisible(false)}
              activeOpacity={0.7}
            >
              <FontAwesome5 name="times" size={18} color="#FFFFFF" />
            </TouchableOpacity>
            {avatarUri && (
              <Image
                source={{ uri: avatarUri }}
                style={styles.fotoModalImage}
                resizeMode="cover"
              />
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileCard: {
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0072CE',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 15,
  },
  roleBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
  },
  roleText: {
    color: '#0072CE',
    fontWeight: 'bold',
    fontSize: 14,
  },
  optionsContainer: {
    paddingHorizontal: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  optionText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#CE1126',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  fotoModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  fotoModalCard: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fotoModalCloseBtn: {
    position: 'absolute',
    top: -48,
    right: 0,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  fotoModalImage: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    backgroundColor: '#000000',
  },
});
