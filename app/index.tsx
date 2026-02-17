import CreateStartshipModal from '@components/add-ship-modal/create-startship-modal';
import AppBar from '@components/app-bar';
import LoadingSpinner from '@components/loading-spinner';
import { colors } from '@config/colors';
import { Starship } from '@models/startship';
import { apiService } from '@services/starship-api';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

export default function Index() {

  const [starships, setStarships] = useState<Starship[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const router = useRouter();

  const fetchData = useCallback(async (page: number = 1, append: boolean = false) => {
    try {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      const response = await apiService.fetchStarships(page);

      if (append) {
        setStarships((prev) => [...prev, ...response.results]);
      } else {
        setStarships(response.results);
      }

      setHasMore(response.next !== null);
      setCurrentPage(page);
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setHasMore(true);
    setSearchQuery('');
    fetchData(1, false);
  }, []);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore && !loading) {
      fetchData(currentPage + 1, true);
    }
  };

  const handleItemPress = (item: Starship) => {
    const id = item.url.split('/').filter(Boolean).pop() || '';
    router.push(`/screens/detail/${id}`);
  };

  const handleCreateSuccess = (newItem: Starship) => {
    setStarships((prev) => [newItem as Starship, ...prev]);
    setShowCreateModal(false);
    Alert.alert('Success', 'Starship created successfully!');
  };

  const filteredData = starships.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: Starship }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemSubtext}>
        Model: {item.model} | Class: {item.starship_class}
      </Text>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <LoadingSpinner size="small" />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppBar title="Star Wars Starships" />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor={colors.dark_gray}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => setShowCreateModal(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.createButtonText}>+ Create New Starship</Text>
      </TouchableOpacity>

      {loading && starships.length === 0 ? (
        <View style={styles.centerContainer}>
          <LoadingSpinner size="large" text="Loading..." />
        </View>
      ) : error && starships.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={() => fetchData(1, false)}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={(item) => item.url}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {searchQuery ? 'No results found' : 'No starships available'}
              </Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
        />
      )}

      <CreateStartshipModal
        visible={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={handleCreateSuccess}
      />
    </SafeAreaView>
  );
}
