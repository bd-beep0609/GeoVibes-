import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Animated, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { getDetallePais } from '../../services/paises';
import { Pais } from '../../types/Pais';
import { agregarFavorito, eliminarFavorito, getFavoritos } from '../../services/favoritos';
import { agregarVisita, getRuta } from '../../services/ruta';
import { useAjustes } from '../../context/AjustesContext';
import { traducir } from '../../constants/traduccionesContenido';
import { BotonVolver } from '../../components/BotonVolver';
import { CULTURA_AMPLIADA } from '../../constants/culturaAmpliada';

export default function DetalleScreen() {
  const { id } = useLocalSearchParams();
  const { t, idioma } = useAjustes();
  const [pais, setPais] = useState<Pais | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInRuta, setIsInRuta] = useState(false);
  const [rutaLoading, setRutaLoading] = useState(false);
  const scrollY = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    cargarDetalle();
  }, [id, idioma]);

  const cargarDetalle = async () => {
    try {
      const data = await getDetallePais(Number(id));
      setPais(data);

      // Carga resiliente de favoritos: no interrumpe el renderizado si falla o viene vacío
      try {
        const favoritos = await getFavoritos();
        const fav = Array.isArray(favoritos) ? favoritos.find(f => f.paisId === Number(id)) : null;
        setIsFavorite(!!fav);
      } catch (favError) {
        console.warn('Error al obtener favoritos del usuario:', favError);
        setIsFavorite(false);
      }

      // Carga resiliente de ruta: no interrumpe el renderizado si falla o viene vacío
      try {
        const ruta = await getRuta();
        const enRuta = Array.isArray(ruta) ? ruta.find(v => v.paisId === Number(id)) : null;
        setIsInRuta(!!enRuta);
      } catch (rutaError) {
        console.warn('Error al obtener la ruta del usuario:', rutaError);
        setIsInRuta(false);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el detalle');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorito = async () => {
    try {
      if (isFavorite) {
        await eliminarFavorito(Number(id));
        setIsFavorite(false);
      } else {
        await agregarFavorito(Number(id));
        setIsFavorite(true);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar favoritos');
    }
  };

  const handleAgregarRuta = async () => {
    if (isInRuta) {
      Alert.alert('Ya en tu ruta', `${pais?.nombre} ya está en tu Mi Ruta.`);
      return;
    }
    setRutaLoading(true);
    try {
      await agregarVisita(Number(id));
      setIsInRuta(true);
      Alert.alert('¡Agregado!', `${pais?.nombre} fue añadido a Mi Ruta.`);
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar a Mi Ruta');
    } finally {
      setRutaLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: '#0072CE' }]}>
        <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </SafeAreaView>
      </View>
    );
  }

  if (!pais) return null;

  // Enriquecer datos culturales (desde la BD o fallback enriquecido de alta fidelidad)
  const paisIdNum = Number(id);
  const culturaEnriquecida = CULTURA_AMPLIADA[paisIdNum];
  const gastronomia = (pais.cultura?.gastronomia && pais.cultura.gastronomia.length > 25)
    ? pais.cultura.gastronomia
    : (culturaEnriquecida?.gastronomia || pais.cultura?.gastronomia);
  const musica = (pais.cultura?.musica && pais.cultura.musica.length > 25)
    ? pais.cultura.musica
    : (culturaEnriquecida?.musica || pais.cultura?.musica);
  const patrimonio = (pais.cultura?.patrimonio && pais.cultura.patrimonio.length > 25)
    ? pais.cultura.patrimonio
    : (culturaEnriquecida?.patrimonio || pais.cultura?.patrimonio);
  const datoCurioso = (pais.cultura?.datoCurioso && pais.cultura.datoCurioso.length > 30)
    ? pais.cultura.datoCurioso
    : (culturaEnriquecida?.datoCurioso || pais.cultura?.datoCurioso);

  const gradientColors: [string, string, string] = [
    pais.colorPrimario || '#0072CE',
    '#FFFFFF',
    pais.colorSecundario || pais.colorPrimario || '#001A52',
  ];

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: [1.5, 1, 1],
    extrapolate: 'clamp',
  });

  const imageTranslateY = scrollY.interpolate({
    inputRange: [-100, 0, 100],
    outputRange: [-50, 0, 50],
    extrapolate: 'clamp',
  });

  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <BotonVolver
            onPress={() => router.back()}
            texto={t('volver')}
            colorPrimario={pais.colorPrimario}
            colorSecundario={pais.colorSecundario}
          />
          <TouchableOpacity style={styles.favoriteButtonPill} onPress={toggleFavorito}>
            <FontAwesome5 name="heart" size={20} color={isFavorite ? "#FF3B30" : "#FFFFFF"} solid={isFavorite} />
          </TouchableOpacity>
        </View>

        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
        >
        <View style={styles.header}>
          {pais.aveImagenUrl ? (
            <Animated.Image
              source={{ uri: pais.aveImagenUrl }}
              style={[
                styles.aveImage,
                { transform: [{ scale: imageScale }, { translateY: imageTranslateY }] }
              ]}
              resizeMode="contain"
            />
          ) : (
            <FontAwesome5 name="dove" size={80} color="#FFFFFF" style={styles.emoji} />
          )}
          <Text style={styles.title}>{traducir(pais.nombre, idioma)}</Text>
          <Text style={styles.subtitle}>{traducir(pais.descripcionBreve, idioma)}</Text>
        </View>

        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <FontAwesome5 name="landmark" size={24} color="#0077D4" style={styles.cardIcon} />
            <Text style={styles.cardLabel}>{t('capital')}</Text>
            <Text style={styles.cardValue}>{traducir(pais.capital, idioma)}</Text>
          </View>

          <View style={styles.card}>
            <FontAwesome5 name="coins" size={24} color="#0077D4" style={styles.cardIcon} />
            <Text style={styles.cardLabel}>{t('moneda')}</Text>
            <Text style={styles.cardValue}>{pais.moneda}</Text>
          </View>

          <View style={styles.card}>
            {pais.aveImagenUrl ? (
              <Image source={{ uri: pais.aveImagenUrl }} style={styles.cardAveImage} resizeMode="contain" />
            ) : (
              <FontAwesome5 name="dove" size={24} color="#0077D4" style={styles.cardIcon} />
            )}
            <Text style={styles.cardLabel}>{t('ave')}</Text>
            <Text style={styles.cardValue}>{traducir(pais.aveNacional, idioma)}</Text>
          </View>
        </View>

        <View style={styles.culturaSection}>
          <Text style={styles.culturaTitle}>{t('cultura')}</Text>
          <View style={styles.culturaCard}>
            <View style={styles.culturaItemContainer}>
              <FontAwesome5 name="utensils" size={15} color="#0077D4" style={styles.culturaIcon} />
              <Text style={styles.culturaItem}>{traducir(gastronomia, idioma)}</Text>
            </View>
            <View style={styles.culturaItemContainer}>
              <FontAwesome5 name="music" size={15} color="#0077D4" style={styles.culturaIcon} />
              <Text style={styles.culturaItem}>{traducir(musica, idioma)}</Text>
            </View>
            <View style={styles.culturaItemContainer}>
              <FontAwesome5 name="landmark" size={15} color="#0077D4" style={styles.culturaIcon} />
              <Text style={styles.culturaItem}>{traducir(patrimonio, idioma)}</Text>
            </View>
            <View style={styles.culturaItemContainer}>
              <FontAwesome5 name="lightbulb" size={15} color="#0077D4" solid style={styles.culturaIcon} />
              <Text style={styles.culturaItem}>{traducir(datoCurioso, idioma)}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.explorarButton}
          onPress={() => router.push({
            pathname: `/lugares/${pais.id}` as any,
            params: {
              paisNombre: pais.nombre,
              colorPrimario: pais.colorPrimario || '#0072CE',
              colorSecundario: pais.colorSecundario || '#0096E6',
            },
          })}
          activeOpacity={0.8}
        >
          <Text style={styles.explorarText}>
            {t('explorarPais')} {traducir(pais.nombre, idioma)}!{' '}
            <FontAwesome5 name="map-marked-alt" size={18} color="#FFFFFF" />
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.rutaButton, isInRuta && styles.rutaButtonVisited]}
          onPress={handleAgregarRuta}
          disabled={rutaLoading}
          activeOpacity={0.8}
        >
          <Text style={styles.rutaText}>
            {rutaLoading ? (
              '...'
            ) : isInRuta ? (
              <>
                <FontAwesome5 name="check-circle" size={16} color="#FFFFFF" solid /> {t('enRuta')}
              </>
            ) : (
              <>
                <FontAwesome5 name="map-marker-alt" size={16} color="#FFFFFF" /> {t('agregarRuta')}
              </>
            )}
          </Text>
        </TouchableOpacity>
      </Animated.ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    zIndex: 100,
  },
  favoriteButtonPill: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: { flex: 1 },
  content: { padding: 20, paddingTop: 10 },
  header: { alignItems: 'center', marginBottom: 30 },
  emoji: { fontSize: 80, marginBottom: 10 },
  aveImage: {
    width: '100%',
    height: 250,
    borderRadius: 20,
    marginBottom: 20,
  },
  cardAveImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginBottom: 5,
  },
  title: { fontSize: 40, fontWeight: 'bold', color: '#0077D4', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#0077D4', fontWeight: '600', textAlign: 'center', marginTop: 10 },
  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 10, width: '31%', alignItems: 'center' },
  cardIcon: { fontSize: 24, marginBottom: 5 },
  cardLabel: { fontSize: 12, color: '#666' },
  cardValue: { fontSize: 14, fontWeight: 'bold', color: '#0077D4', textAlign: 'center' },
  culturaSection: { marginTop: 22 },
  culturaTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12 },
  culturaCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  culturaItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  culturaIcon: {
    width: 22,
    marginTop: 3,
    marginRight: 10,
    textAlign: 'center',
  },
  culturaItem: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  explorarButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  explorarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  rutaButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
    cursor: Platform.OS === 'web' ? ('pointer' as any) : undefined,
  },
  rutaButtonVisited: {
    backgroundColor: 'rgba(46, 125, 50, 0.65)',
    borderColor: '#81C784',
  },
  rutaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});