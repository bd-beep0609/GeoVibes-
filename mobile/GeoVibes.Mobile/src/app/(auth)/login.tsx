import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { login } from '../../services/auth';
import { useAjustes } from '../../context/AjustesContext';
import { MapaElSalvador } from '../../components/MapaElSalvador';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useAjustes();

  const mostrarAlerta = (mensaje: string) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(mensaje);
    } else {
      Alert.alert('Error', mensaje);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      mostrarAlerta('Por favor, completa todos los campos');
      return;
    }

    setLoading(true);
    try {
      const data = await login(email.trim(), password);

      // Guardar token y datos del usuario en localStorage en Web
      if (typeof window !== 'undefined' && window.localStorage && data) {
        try {
          window.localStorage.setItem('token', data.token);
          window.localStorage.setItem('usuarioId', data.id?.toString() || '');
          window.localStorage.setItem('usuario', JSON.stringify(data));
          window.localStorage.setItem('nombreCompleto', data.nombreCompleto || '');
          window.localStorage.setItem('rol', data.rol || '');
          window.localStorage.setItem('correo', data.correo || email.trim());
        } catch (e) {
          console.warn('Error guardando en localStorage:', e);
        }
      }

      // Redirigir a la pantalla principal
      try {
        router.replace('/(tabs)/home');
      } catch {
        router.replace('/');
      }
    } catch (error: any) {
      console.error('Error durante el inicio de sesión:', error);
      const mensaje =
        error?.response?.data?.mensaje ||
        error?.message ||
        'Credenciales inválidas. Por favor, verifica tu correo y contraseña.';
      mostrarAlerta(mensaje);
    } finally {
      // Siempre apagar el loading para evitar que el spinner se quede girando indefinidamente
      setLoading(false);
    }
  };

  // Manejo elegante del texto "¿No tienes cuenta? Regístrate"
  const textoNoCuenta = t('noTienesCuenta') || '¿No tienes cuenta? Regístrate';
  const tieneInterrogacion = textoNoCuenta.includes('?');
  const partePregunta = tieneInterrogacion ? textoNoCuenta.split('?')[0] + '? ' : '¿No tienes cuenta? ';
  const parteEnlace = tieneInterrogacion ? textoNoCuenta.split('?')[1].trim() : 'Regístrate';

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

            {/* Título únicamente 'Bienvenido' (sin palabra 'vibes') */}
            <Text style={styles.titleWelcome}>{t('bienvenido')}</Text>
            <Text style={styles.subtitle}>{t('iniciaSesion')}</Text>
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
            {/* Campo Correo Electrónico */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="envelope" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder={t('correo')}
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Campo Contraseña con botón de ojo */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="lock" size={18} color="#94A3B8" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder={t('contrasena')}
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

            {/* Botón principal de Iniciar Sesión en píldora azul vibrante (#0077D4) */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>{t('iniciarSesion')}</Text>
              )}
            </TouchableOpacity>

            {/* Enlace inferior con resaltado azul */}
            <TouchableOpacity
              style={styles.registerLinkContainer}
              onPress={() => router.push('/(auth)/registro')}
              activeOpacity={0.7}
            >
              <Text style={styles.registerText}>
                {partePregunta}
                <Text style={styles.registerLink}>{parteEnlace}</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0072CE',
  },
  headerGradient: {
    height: '40%',
    minHeight: 220,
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
    paddingTop: 36,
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
    marginBottom: 16,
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
  eyeButton: {
    padding: 8,
  },
  loginButton: {
    backgroundColor: '#0077D4',
    borderRadius: 25,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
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
    marginTop: 24,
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
});
