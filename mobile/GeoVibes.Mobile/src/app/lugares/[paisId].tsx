import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { getLugaresPorPais, Lugar } from '../../services/lugares';
import { useAjustes } from '../../context/AjustesContext';
import { traducir } from '../../constants/traduccionesContenido';
import { BotonVolver } from '../../components/BotonVolver';

interface CategoriaIconMeta {
  iconName: string;
  color: string;
  bgColor: string;
}

const getCategoriaIconMeta = (item: Lugar): CategoriaIconMeta => {
  const cat = (item.categoriaNombre || '').toLowerCase();
  const nom = (item.nombre || '').toLowerCase();
  const desc = (item.descripcion || '').toLowerCase();
  const texto = `${cat} ${nom} ${desc}`;

  // Playa / Costa / Mar / Islas
  if (/playa|costa|cayo|bah[ií]a|mar|isla|beach|archipi[eé]lago|arrecife/i.test(texto)) {
    return { iconName: 'umbrella-beach', color: '#0284C7', bgColor: 'rgba(2, 132, 199, 0.15)' };
  }
  // Volcanes / Montañas / Cráteres
  if (/volc[aá]n|cr[aá]ter|ilamatepec|arenal|bar[uú]|boquer[oó]n|masaya/i.test(texto)) {
    return { iconName: 'mountain', color: '#DC2626', bgColor: 'rgba(220, 38, 38, 0.15)' };
  }
  // Naturaleza / Bosque / Parques / Selva / Ecoturismo
  if (/naturaleza|parque|bosque|reserva|selva|ca[nñ][oó]n|monta[nñ]a|yunque|monteverde|tortuguero|cueva|fauna|flora/i.test(texto)) {
    return { iconName: 'tree', color: '#16A34A', bgColor: 'rgba(22, 163, 74, 0.15)' };
  }
  // Historia / Arqueología / Monumentos / Ruinas / Castillos
  if (/historia|arqueolog|ruina|pir[aá]mide|maya|inca|chich[eé]n|teotihuac[aá]n|tikal|cop[aá]n|cer[eé]n|castillo|fuerte|fortaleza|templo|monumento|catedral|iglesia|palacio|morro/i.test(texto)) {
    return { iconName: 'landmark', color: '#D97706', bgColor: 'rgba(217, 119, 6, 0.15)' };
  }
  // Ciudad / Centros urbanos / Arquitectura moderna
  if (/ciudad|centro hist[oó]rico|torre|puente|avenida|malec[oó]n|urbano|barrio|viejo|colonial/i.test(texto)) {
    return { iconName: 'city', color: '#2563EB', bgColor: 'rgba(37, 99, 235, 0.15)' };
  }
  // Gastronomía / Restaurantes / Mercados
  if (/gastronom|comida|restaurante|mercado|caf[eé]|degustaci[oó]n|culinari|asado/i.test(texto)) {
    return { iconName: 'utensils', color: '#EA580C', bgColor: 'rgba(234, 88, 12, 0.15)' };
  }
  // Aventura / Deportes / Senderismo
  if (/aventura|senderismo|trekking|escalada|telef[eé]rico|canopy|rafting|surf|buceo|deporte/i.test(texto)) {
    return { iconName: 'hiking', color: '#059669', bgColor: 'rgba(5, 150, 105, 0.15)' };
  }
  // Cascada / Ríos / Lagos
  if (/cascada|catarata|salto|r[ií]o|lago|laguna|poza|cenote|waterfall/i.test(texto)) {
    return { iconName: 'water', color: '#0284C7', bgColor: 'rgba(2, 132, 199, 0.15)' };
  }
  // Museos / Arte
  if (/museo|arte|teatro|galer[ií]a/i.test(texto)) {
    return { iconName: 'palette', color: '#9333EA', bgColor: 'rgba(147, 51, 234, 0.15)' };
  }

  // Fallback seguro
  return { iconName: 'map-marked-alt', color: '#0077D4', bgColor: 'rgba(0, 119, 212, 0.15)' };
};

export default function LugaresScreen() {
  const { paisId, paisNombre, colorPrimario, colorSecundario } = useLocalSearchParams<{
    paisId: string;
    paisNombre: string;
    colorPrimario: string;
    colorSecundario: string;
  }>();

  const { t, idioma } = useAjustes();
  const [lugares, setLugares] = useState<Lugar[]>([]);
  const [loading, setLoading] = useState(true);

  const primary = colorPrimario || '#0072CE';
  const secondary = colorSecundario || '#0096E6';

  useEffect(() => {
    cargarLugares();
  }, [paisId, idioma]);

  const cargarLugares = async () => {
    try {
      const data = await getLugaresPorPais(Number(paisId));
      setLugares(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los lugares turísticos');
    } finally {
      setLoading(false);
    }
  };

  const renderLugar = ({ item }: { item: Lugar }) => {
    const meta = getCategoriaIconMeta(item);
    return (
      <View style={styles.lugarCard}>
        {item.imagenUrl ? (
          <Image source={{ uri: item.imagenUrl }} style={styles.lugarImage} resizeMode="cover" />
        ) : (
          <View style={[styles.lugarImagePlaceholder, { backgroundColor: primary }]}>
            <View style={styles.placeholderIconWrapper}>
              <FontAwesome5 name={meta.iconName} size={36} color="#FFFFFF" />
            </View>
          </View>
        )}
        <View style={styles.lugarInfo}>
          <View style={styles.lugarHeader}>
            <Text style={styles.lugarNombre}>{traducir(item.nombre, idioma)}</Text>
            <View style={[styles.categoriaIconCircle, { backgroundColor: meta.bgColor }]}>
              <FontAwesome5 name={meta.iconName} size={15} color={meta.color} />
            </View>
          </View>
          <Text style={styles.lugarCiudad}>
            <FontAwesome5 name="map-marker-alt" size={14} color="#666" /> {traducir(item.ciudad, idioma)}
          </Text>
          {item.categoriaNombre && (
            <View style={[styles.categoriaBadge, { backgroundColor: meta.bgColor }]}>
              <FontAwesome5 name={meta.iconName} size={12} color={meta.color} style={{ marginRight: 6 }} />
              <Text style={[styles.categoriaText, { color: meta.color }]}>
                {traducir(item.categoriaNombre, idioma)}
              </Text>
            </View>
          )}
          {item.descripcion && (
            <Text style={styles.lugarDescripcion} numberOfLines={3}>{traducir(item.descripcion, idioma)}</Text>
          )}
        </View>
      </View>
    );
  };

  const gradientColors: [string, string, string] = [primary, '#FFFFFF', secondary];

  return (
    <LinearGradient colors={gradientColors} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.headerBar}>
        <BotonVolver
          onPress={() => router.back()}
          texto={t('volver')}
          colorPrimario={primary}
          colorSecundario={secondary}
          style={{ marginBottom: 12 }}
        />
        <Text style={styles.headerTitle}><FontAwesome5 name="map-marked-alt" size={24} color="#FFFFFF" /> {t('explorarPais')} {traducir(paisNombre, idioma)}!</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={primary} />
        </View>
      ) : lugares.length === 0 ? (
        <View style={styles.emptyContainer}>
          <FontAwesome5 name="umbrella-beach" size={60} color="#666" style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>Sin lugares aún</Text>
          <Text style={styles.emptySubtitle}>
            No hay lugares turísticos registrados para {paisNombre}.
          </Text>
        </View>
      ) : (
        <FlatList
          data={lugares}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderLugar}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerBar: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: { fontSize: 60, marginBottom: 15 },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  emptySubtitle: { fontSize: 16, color: '#666', textAlign: 'center' },
  listContent: { padding: 20, paddingBottom: 40 },
  lugarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lugarImage: {
    width: '100%',
    height: 160,
  },
  lugarImagePlaceholder: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lugarInfo: { padding: 15 },
  lugarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  lugarNombre: { fontSize: 18, fontWeight: 'bold', color: '#1a1a1a', flex: 1 },
  categoriaIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  lugarCiudad: { fontSize: 14, color: '#666', marginBottom: 8 },
  categoriaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 8,
  },
  categoriaText: { fontSize: 12, fontWeight: '700' },
  lugarDescripcion: { fontSize: 14, color: '#444', lineHeight: 20 },
});
