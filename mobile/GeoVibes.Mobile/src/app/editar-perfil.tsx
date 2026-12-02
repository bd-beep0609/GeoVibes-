import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
  Image,
  Modal,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { actualizarPerfil, cambiarPassword } from '../services/perfil';
import { getPaises } from '../services/paises';
import { useAjustes } from '../context/AjustesContext';

const PAISES_FALLBACK = [
  'El Salvador', 'Guatemala', 'Honduras', 'Costa Rica', 'Nicaragua', 'Panamá',
  'México', 'Colombia', 'Argentina', 'Chile', 'Perú', 'Brasil', 'Uruguay',
  'República Dominicana', 'Ecuador', 'Bolivia', 'Paraguay', 'Estados Unidos', 'Canadá'
];

export default function EditarPerfilScreen() {
  const router = useRouter();
  const { t } = useAjustes();

  // Profile fields
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [paisOrigen, setPaisOrigen] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  // Modals
  const [modalFotoVisible, setModalFotoVisible] = useState(false);
  const [modalPaisVisible, setModalPaisVisible] = useState(false);

  // Country picker states
  const [paises, setPaises] = useState<{ id: number | string; nombre: string; region?: string }[]>([]);
  const [busquedaPais, setBusquedaPais] = useState('');
  const [cargandoPaises, setCargandoPaises] = useState(false);

  // Password fields
  const [passwordActual, setPasswordActual] = useState('');
  const [passwordNueva, setPasswordNueva] = useState('');
  const [showPasswordActual, setShowPasswordActual] = useState(false);
  const [showPasswordNueva, setShowPasswordNueva] = useState(false);

  // States
  const [loading, setLoading] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
    cargarListaPaises();
  }, []);

  const cargarDatos = async () => {
    try {
      const nombre = await AsyncStorage.getItem('nombreCompleto');
      const email = await AsyncStorage.getItem('correo');
      const pais = await AsyncStorage.getItem('paisOrigen');
      const avatar = await AsyncStorage.getItem('avatarUri');

      if (nombre) setNombreCompleto(nombre);
      if (email) setCorreo(email);
      if (pais) setPaisOrigen(pais);
      if (avatar) setAvatarUri(avatar);
    } catch (error) {
      console.error('Error al cargar datos locales', error);
    } finally {
      setInitialLoading(false);
    }
  };

  const cargarListaPaises = async () => {
    setCargandoPaises(true);
    try {
      const data = await getPaises();
      if (Array.isArray(data) && data.length > 0) {
        setPaises(data);
      } else {
        setPaises(PAISES_FALLBACK.map((nombre, i) => ({ id: i + 1, nombre })));
      }
    } catch {
      setPaises(PAISES_FALLBACK.map((nombre, i) => ({ id: i + 1, nombre })));
    } finally {
      setCargandoPaises(false);
    }
  };

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Se necesita permiso para acceder a la galería.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setAvatarUri(uri);
      await AsyncStorage.setItem('avatarUri', uri);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('avatarUri', uri);
      }
    }
  };

  const handleEliminarFoto = async () => {
    setAvatarUri(null);
    try {
      await AsyncStorage.removeItem('avatarUri');
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem('avatarUri');
      }
    } catch (e) {
      console.warn('Error al eliminar avatar:', e);
    }
  };

  const handleGuardarPerfil = async () => {
    if (!nombreCompleto || !correo || !paisOrigen) {
      Alert.alert('Error', 'Nombre, correo y país son obligatorios.');
      return;
    }

    setLoading(true);
    try {
      await actualizarPerfil({ nombreCompleto, correo, paisOrigen });
      if (!avatarUri) {
        await AsyncStorage.removeItem('avatarUri');
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem('avatarUri');
        }
      } else {
        await AsyncStorage.setItem('avatarUri', avatarUri);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('avatarUri', avatarUri);
        }
      }
      Alert.alert('Éxito', 'Perfil actualizado correctamente.');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.mensaje || 'No se pudo actualizar el perfil.');
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarPassword = async () => {
    if (!passwordActual || !passwordNueva) {
      Alert.alert('Error', 'Ambas contraseñas son requeridas.');
      return;
    }
    if (passwordNueva.length < 6) {
      Alert.alert('Error', 'La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoadingPassword(true);
    try {
      await cambiarPassword(passwordActual, passwordNueva);
      Alert.alert('Éxito', 'Contraseña cambiada correctamente.');
      setPasswordActual('');
      setPasswordNueva('');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.mensaje || 'No se pudo cambiar la contraseña.');
    } finally {
      setLoadingPassword(false);
    }
  };

  const paisesFiltrados = paises.filter(p =>
    p.nombre.toLowerCase().includes(busquedaPais.toLowerCase())
  );

  if (initialLoading) {
    return (
      <LinearGradient colors={['#0072CE', '#0096E6']} style={styles.container}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#FFFFFF" style={{ marginTop: 50 }} />
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0072CE', '#0096E6']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <FontAwesome5 name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.title}>Editar Perfil</Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {/* SECCIÓN AVATAR */}
            <View style={styles.avatarSection}>
              <View style={styles.avatarContainer}>
                <TouchableOpacity
                  onPress={() => (avatarUri ? setModalFotoVisible(true) : handlePickImage())}
                  style={styles.avatarTouchable}
                  activeOpacity={0.8}
                >
                  {avatarUri ? (
                    <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <Text style={styles.avatarText}>{nombreCompleto.charAt(0).toUpperCase()}</Text>
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity onPress={handlePickImage} style={styles.editIconBadge} activeOpacity={0.8}>
                  <FontAwesome5 name="camera" size={12} color="#0072CE" />
                </TouchableOpacity>
              </View>
              <Text style={styles.avatarLabel}>Toca para cambiar foto</Text>

              {avatarUri && (
                <TouchableOpacity
                  onPress={handleEliminarFoto}
                  style={styles.deletePhotoButton}
                  activeOpacity={0.7}
                >
                  <FontAwesome5 name="trash-alt" size={12} color="#EF4444" style={{ marginRight: 6 }} />
                  <Text style={styles.deletePhotoText}>Eliminar foto</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* SECCIÓN DATOS PERFIL */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Datos Personales</Text>

              <View style={styles.inputContainer}>
                <FontAwesome5 name="user" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre completo"
                  placeholderTextColor="#666"
                  value={nombreCompleto}
                  onChangeText={setNombreCompleto}
                />
              </View>

              <View style={styles.inputContainer}>
                <FontAwesome5 name="envelope" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Correo electrónico"
                  placeholderTextColor="#666"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={correo}
                  onChangeText={setCorreo}
                />
              </View>

              {/* Selector desplegable de País de origen conectado a getPaises() */}
              <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setModalPaisVisible(true)}
                activeOpacity={0.8}
              >
                <FontAwesome5 name="globe-americas" size={20} color="#666" style={styles.inputIcon} />
                <Text
                  style={[
                    styles.dropdownText,
                    !paisOrigen && styles.dropdownPlaceholder,
                  ]}
                  numberOfLines={1}
                >
                  {paisOrigen || 'País de origen'}
                </Text>
                <FontAwesome5 name="chevron-down" size={14} color="#666" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveButton} onPress={handleGuardarPerfil} disabled={loading}>
                {loading ? (
                  <ActivityIndicator color="#0072CE" />
                ) : (
                  <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                )}
              </TouchableOpacity>
            </View>

            {/* SECCIÓN CAMBIAR CONTRASEÑA */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cambiar Contraseña</Text>

              <View style={styles.inputContainer}>
                <FontAwesome5 name="lock" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña actual"
                  placeholderTextColor="#666"
                  secureTextEntry={!showPasswordActual}
                  value={passwordActual}
                  onChangeText={setPasswordActual}
                />
                <TouchableOpacity onPress={() => setShowPasswordActual(!showPasswordActual)} style={{ padding: 10 }}>
                  <FontAwesome5 name={showPasswordActual ? "eye-slash" : "eye"} size={20} color="#666" />
                </TouchableOpacity>
              </View>

              <View style={styles.inputContainer}>
                <FontAwesome5 name="lock" size={20} color="#666" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nueva contraseña"
                  placeholderTextColor="#666"
                  secureTextEntry={!showPasswordNueva}
                  value={passwordNueva}
                  onChangeText={setPasswordNueva}
                />
                <TouchableOpacity onPress={() => setShowPasswordNueva(!showPasswordNueva)} style={{ padding: 10 }}>
                  <FontAwesome5 name={showPasswordNueva ? "eye-slash" : "eye"} size={20} color="#666" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={[styles.saveButton, styles.passwordButton]} onPress={handleCambiarPassword} disabled={loadingPassword}>
                {loadingPassword ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.passwordButtonText}>Actualizar Contraseña</Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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

      {/* Modal selector desplegable de países */}
      <Modal
        visible={modalPaisVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalPaisVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Selecciona tu país de origen</Text>
              <TouchableOpacity
                onPress={() => setModalPaisVisible(false)}
                style={styles.modalCloseButton}
              >
                <FontAwesome5 name="times" size={18} color="#64748B" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalSearchContainer}>
              <FontAwesome5 name="search" size={14} color="#94A3B8" style={{ marginRight: 8 }} />
              <TextInput
                style={styles.modalSearchInput}
                placeholder="Buscar país..."
                placeholderTextColor="#94A3B8"
                value={busquedaPais}
                onChangeText={setBusquedaPais}
                clearButtonMode="while-editing"
              />
            </View>

            {cargandoPaises ? (
              <View style={styles.modalLoading}>
                <ActivityIndicator color="#0077D4" size="large" />
                <Text style={{ marginTop: 10, color: '#64748B' }}>Cargando países...</Text>
              </View>
            ) : (
              <FlatList
                data={paisesFiltrados}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => {
                  const seleccionado = item.nombre === paisOrigen;
                  return (
                    <TouchableOpacity
                      style={[
                        styles.countryItem,
                        seleccionado && styles.countryItemSelected,
                      ]}
                      onPress={() => {
                        setPaisOrigen(item.nombre);
                        setModalPaisVisible(false);
                        setBusquedaPais('');
                      }}
                      activeOpacity={0.7}
                    >
                      <FontAwesome5
                        name="map-pin"
                        size={14}
                        color={seleccionado ? '#0077D4' : '#94A3B8'}
                        style={{ marginRight: 12 }}
                      />
                      <Text
                        style={[
                          styles.countryItemText,
                          seleccionado && styles.countryItemTextSelected,
                        ]}
                      >
                        {item.nombre}
                      </Text>
                      {seleccionado && (
                        <FontAwesome5 name="check" size={14} color="#0077D4" />
                      )}
                    </TouchableOpacity>
                  );
                }}
                ListEmptyComponent={
                  <View style={{ padding: 20, alignItems: 'center' }}>
                    <Text style={{ color: '#94A3B8' }}>No se encontraron países</Text>
                  </View>
                }
              />
            )}
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  avatarContainer: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarTouchable: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#0072CE',
  },
  editIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0072CE',
    zIndex: 5,
  },
  avatarLabel: {
    color: '#FFFFFF',
    marginTop: 10,
    opacity: 0.8,
  },
  deletePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  deletePhotoText: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 16,
    paddingHorizontal: 12,
    height: 50,
  },
  inputIcon: {
    width: 24,
    textAlign: 'center',
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#333333',
    fontSize: 16,
    height: '100%',
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },
  dropdownPlaceholder: {
    color: '#666666',
  },
  saveButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  saveButtonText: {
    color: '#0072CE',
    fontSize: 16,
    fontWeight: 'bold',
  },
  passwordButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  passwordButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Modal visor foto ampliada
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
  // Modal selector de países
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    width: '100%',
    maxWidth: 440,
    maxHeight: '80%',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  modalCloseButton: {
    padding: 6,
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  modalSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F5F8',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalSearchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
  },
  modalLoading: {
    padding: 30,
    alignItems: 'center',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  countryItemSelected: {
    backgroundColor: '#EFF6FF',
  },
  countryItemText: {
    flex: 1,
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
  },
  countryItemTextSelected: {
    color: '#0077D4',
    fontWeight: '700',
  },
});
