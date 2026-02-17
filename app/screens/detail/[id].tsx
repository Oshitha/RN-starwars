import DetailRow from '@components/detail-row';
import LoadingSpinner from '@components/loading-spinner';
import { Starship } from '@models/startship';
import { apiService } from '@services/starship-api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Film } from '../../api/models/film';
import { styles } from './styles';

export default function DetailScreen() {

  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [starship, setStarship] = useState<Starship | null>(null);
  const [films, setFilms] = useState<Film[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const starshipData = await apiService.fetchStarship(id);
      setStarship(starshipData);

      if (starshipData.films && starshipData.films.length > 0) {
        try {
          const filmPromises = starshipData.films.map((url) => apiService.fetchFilm(url));
          const filmData = await Promise.all(filmPromises);
          setFilms(filmData);
        } catch {
          setFilms([]);
        }
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const showShipDetails = () => {
    if (!starship) return null;

    const basicInformation = [
      { label: 'Name' },
      { label: 'Model' },
      { label: 'Manufacturer' }
    ];

    const specifications = [
      { label: 'Length' },
      { label: 'Max Atmosphering Speed' },
      { label: 'Crew' },
      { label: 'Passengers' },
      { label: 'Cargo Capacity' },
      { label: 'Consumables' },
    ];


    const sections = [
      { title: 'Basic Information', fields: basicInformation },
      { title: 'Specifications', fields: specifications },
    ];

    return (
      <View style={styles.detailsContainer}>
        {sections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.fields.map((item, index) => (
              <DetailRow
                key={index}
                label={item.label}
                value={String(starship[item.label.toLowerCase() as keyof Starship] || 'N/A')}
              />
            ))}
          </View>
        ))}

        {films.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Films ({films.length})</Text>
            {films.map((item, index) => (
              <View key={index} style={styles.filmItem}>
                <Text style={styles.filmText}>
                  Episode {item.episode_id}: {item.title}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.centerContainer}>
          <LoadingSpinner size="large" text="Loading..." />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Starship Details</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {showShipDetails()}
        {error && (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchDetail}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
