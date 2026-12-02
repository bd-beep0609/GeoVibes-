import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { registro } from '../../services/auth';
import { getPaises } from '../../services/paises';
import { Pais } from '../../types/Pais';
import { MapaElSalvador } from '../../components/MapaElSalvador';

// Lista de respaldo en caso de demora de red al iniciar la app
const PAISES_FALLBACK = [
  'El Salvador', 'Guatemala', 'Honduras', 'Costa Rica', 'Nicaragua', 'Panamá',
  'México', 'Colombia', 'Argentina', 'Chile', 'Perú', 'Brasil', 'Uruguay',
  'República Dominicana', 'Ecuador', 'Bolivia', 'Paraguay', 'Estados Unidos', 'Canadá'
];

export default function RegisterScreen() {
  const router = useRouter();

  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [paisOrigen, setPaisOrigen] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Estados para el selector desplegable de países
  const [paises, setPaises] = useState<{ id: number | string; nombre: string; region?: string }[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [busquedaPais, setBusquedaPais] = useState('');
  const [cargandoPaises, setCargandoPaises] = useState(false);

  useEffect(() => {
    cargarListaPaises();
  }, []);

  const cargarListaPaises = async () => {
    setCargandoPaises(true);
    try {
      const data = await getPaises();
      if (Array.isArray(data) && data.length > 0) {
        setPaises(data);
      } else {
        setPaises(PAISES_FALLBACK.map((p, idx) => ({ id: idx + 1, nombre: p })));
      }
    } catch (err) {
      console.warn('No se pudieron obtener países de la API, usando respaldo:', err);
      setPaises(PAISES_FALLBACK.map((p, idx) => ({ id: idx + 1, nombre: p })));
    } finally {
      setCargandoPaises(false);
    }
  };

  const mostrarAlerta = (mensaje: string) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(mensaje);
    } else {
      Alert.alert('Error', mensaje);
    }
  };

  const handleRegister = async () => {
    if (!nombreCompleto || !correo || !paisOrigen || !password || !confirmPassword) {
      mostrarAlerta('Todos los campos son obligatorios');
      return;
    }

    if (password !== confirmPassword) {
      mostrarAlerta('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    try {
      await registro(nombreCompleto.trim(), correo.trim(), paisOrigen, password);
      try {
        router.replace('/(tabs)/home');
      } catch {
        router.replace('/');
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.mensaje ||
        error?.message ||
        'Error al registrar usuario. Verifica si el correo ya existe.';
      mostrarAlerta(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Filtrado de países según búsqueda
  const paisesFiltrados = paises.filter(p =>
    p.nombre.toLowerCase().includes(busquedaPais.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 1. Mitad superior: Encabezado azul degradado (#0072CE a #0096E6) */}
      <LinearGradient
        colors={['#0072CE', '#0096E6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.headerGradient}
      >
        <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
          <View style={styles.headerContent}>
            {/* Ícono de silueta vectorial SVG del mapa de El Salvador */}
            <View style={styles.mapIconCircle}>
              <MapaElSalvador width={68} height={38} color="#FFFFFF" fillColor="rgba(255, 255, 255, 0.15)" />
            </View>

            {/* Título 'Regístrate' y subtítulo */}
            <Text style={styles.titleWelcome}>Regístrate</Text>
            <Text style={styles.subtitle}>Únete a la comunidad viajera</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* 2. Tarjeta inferior blanca con bordes superiores redondeados (borderTopLeftRadius: 32) */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.cardWrapper}
      >
        <View style={styles.cardContainer}>
          <ScrollView
            contentContainerStyle={styles.cardScrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Campo Nombre Completo */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="user" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Nombre completo"
                placeholderTextColor="#94A3B8"
                value={nombreCompleto}
                onChangeText={setNombreCompleto}
              />
            </View>

            {/* Campo Correo Electrónico */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="envelope" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Correo electrónico"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={correo}
                onChangeText={setCorreo}
              />
            </View>

            {/* Selector desplegable de País de origen conectado a la API */}
            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setModalVisible(true)}
              activeOpacity={0.8}
            >
              <FontAwesome5 name="globe-americas" size={18} color="#94A3B8" style={styles.inputIcon} />
              <Text
                style={[
                  styles.dropdownText,
                  !paisOrigen && styles.dropdownPlaceholder,
                ]}
                numberOfLines={1}
              >
                {paisOrigen || 'País de origen'}
              </Text>
              <FontAwesome5 name="chevron-down" size={14} color="#94A3B8" />
            </TouchableOpacity>

            {/* Campo Contraseña con botón de ojo */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                activeOpacity={0.7}
              >
                <FontAwesome5
                  name={showPassword ? 'eye-slash' : 'eye'}
                  size={18}
                  color="#94A3B8"
                />
              </TouchableOpacity>
            </View>

            {/* Campo Confirmar Contraseña con botón de ojo */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Confirmar contraseña"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeButton}
                activeOpacity={0.7}
              >
                <FontAwesome5
                  name={showConfirmPassword ? 'eye-slash' : 'eye'}
                  size={18}
                  color="#94A3B8"
                />
              </TouchableOpacity>
            </View>

            {/* Botón principal Registrar Cuenta en píldora azul vibrante (#0077D4) */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>Registrar Cuenta</Text>
              )}
            </TouchableOpacity>

            {/* Enlace inferior con resaltado azul */}
            <TouchableOpacity
              style={styles.registerLinkContainer}
              onPress={() => router.push('/(auth)/login')}
              activeOpacity={0.7}
            >
              <Text style={styles.registerText}>
                ¿Ya tienes cuenta?{' '}
                <Text style={styles.registerLink}>Inicia Sesión</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {/* Modal / Selector Desplegable de Países */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Cabecera del modal */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Selecciona tu país de origen</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <FontAwesome5 name="times" size={18} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* Buscador de países dentro del modal */}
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

            {/* Lista de países */}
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
                        setModalVisible(false);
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0072CE',
  },
  headerGradient: {
    height: '38%',
    minHeight: 210,
    width: '100%',
  },
  headerSafeArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  titleWelcome: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.88)',
    textAlign: 'center',
    marginTop: 6,
    fontWeight: '400',
  },
  cardWrapper: {
    flex: 1,
    marginTop: -24, // Superposición sobre el degradado azul
  },
  cardContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 10,
    overflow: 'hidden',
  },
  cardScrollContent: {
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 32,
    flexGrow: 1,
    justifyContent: 'flex-start',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F5F8',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  inputIcon: {
    marginRight: 12,
    width: 20,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    height: '100%',
    color: '#1E293B',
    fontSize: 15,
    fontWeight: '500',
  },
  dropdownText: {
    flex: 1,
    color: '#1E293B',
    fontSize: 15,
    fontWeight: '500',
  },
  dropdownPlaceholder: {
    color: '#94A3B8',
  },
  eyeButton: {
    padding: 8,
  },
  loginButton: {
    backgroundColor: '#0077D4',
    borderRadius: 25,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#0077D4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  registerLinkContainer: {
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  registerText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
  },
  registerLink: {
    color: '#0077D4',
    fontWeight: '700',
  },
  // Modal styles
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
