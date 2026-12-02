import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { getPaises } from '../../services/paises';
import { Pais } from '../../types/Pais';
import { useAjustes } from '../../context/AjustesContext';
import { traducir } from '../../constants/traduccionesContenido';

const REGIONS = ['todos', 'norteamerica', 'centroamerica', 'sudamerica', 'caribe'];

export default function HomeScreen() {
  const { t, idioma } = useAjustes();
  const [paises, setPaises] = useState<Pais[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('todos');

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPaises();
    }, 500);

    return () => clearTimeout(timer);
  }, [search, selectedRegion, idioma]);

  const fetchPaises = async () => {
    setLoading(true);
    try {
      const regionForApi = selectedRegion === 'todos' ? 'Todos' :
        selectedRegion === 'norteamerica' ? 'Norteamérica' :
          selectedRegion === 'centroamerica' ? 'Centroamérica' :
            selectedRegion === 'sudamerica' ? 'Sudamérica' : 'Caribe';
      const data = await getPaises(regionForApi, search);
      setPaises(data);
    } catch (error) {
      console.error('Error fetching paises:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPais = ({ item }: { item: Pais }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/detalle/${item.id}`)}
    >
      <Image
        source={{ uri: item.banderaUrl || 'https://via.placeholder.com/150' }}
        style={styles.flag}
        resizeMode="cover"
      />
      <View style={styles.cardContent}>
        <Text style={styles.countryName}>{traducir(item.nombre, idioma)}</Text>
        <Text style={styles.countryRegion}>{traducir(item.region, idioma)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0072CE', '#0096E6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.headerGradient}
      >
        <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
          <Text style={styles.title}>{t('explorar')}</Text>
          <Text style={styles.subtitle}>{t('encuentraDestino')}</Text>

          <View style={styles.searchContainer}>
            <FontAwesome5 name="search" size={18} color="#64748B" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={t('buscarPais')}
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.filtersContainer}>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={REGIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.filterButton,
                    selectedRegion === item && styles.filterButtonActive
                  ]}
                  onPress={() => setSelectedRegion(item)}
                >
                  <Text style={[
                    styles.filterText,
                    selectedRegion === item && styles.filterTextActive
                  ]}>
                    {t(item)}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </SafeAreaView>
      </LinearGradient>

      <View style={styles.gridContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#0077D4" style={styles.loader} />
        ) : (
          <FlatList
            data={paises}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            renderItem={renderPais}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={styles.columnWrapper}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0072CE',
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  headerSafeArea: {
    paddingTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.88)',
    marginBottom: 16,
    fontWeight: '400',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    alignItems: 'center',
    height: 50,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '500',
  },
  filtersContainer: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  filterButtonActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#0077D4',
    fontWeight: '700',
  },
  gridContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -10,
    paddingTop: 20,
  },
  loader: {
    marginTop: 50,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    width: '48%',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  flag: {
    width: '100%',
    height: 100,
    backgroundColor: '#E0E0E0',
  },
  cardContent: {
    padding: 12,
  },
  countryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0033A0',
    marginBottom: 4,
  },
  countryRegion: {
    fontSize: 12,
    color: '#666666',
  }
});