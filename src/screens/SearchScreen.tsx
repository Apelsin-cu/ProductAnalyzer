import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { openFoodFactsAPI } from '../api/openFoodFactsAPI';
import { Product } from '../types/Product';
import ProductCard from '../components/ProductCard';
import ProductDetails from '../components/ProductDetails';
import { databaseService } from '../services/databaseService';

interface SearchScreenProps {
  navigation?: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const handleSearch = useCallback(async (query: string, pageNum: number = 1) => {
    if (!query.trim()) {
      setProducts([]);
      setError('');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await openFoodFactsAPI.searchProducts(query, pageNum, 20);

      if (result.products.length === 0 && pageNum === 1) {
        setError('Продукты не найдены');
        setProducts([]);
      } else if (pageNum === 1) {
        setProducts(result.products);
        setHasMore(result.products.length >= 20);
      } else {
        setProducts((prev) => [...prev, ...result.products]);
        setHasMore(result.products.length >= 20);
      }
    } catch (err) {
      setError('Ошибка при поиске. Проверьте подключение к интернету.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAddToDaily = async (product: Product, servingSize: number) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await databaseService.saveProduct({
        ...product,
        savedAt: new Date().toISOString(),
        servingSize,
      });

      // Обновляем статистику дня
      const dailyStats = await databaseService.getDailyStats(today);
      if (dailyStats) {
        // Пересчитываем калории
        const products = await databaseService.getProductsByDate(today);
        let totalCalories = 0;
        let totalProteins = 0;
        let totalFats = 0;
        let totalCarbs = 0;

        products.forEach((p) => {
          const factor = (p.servingSize || 100) / 100;
          totalCalories += Math.round((p.energy_kcal_100g || 0) * factor);
          totalProteins += (p.proteins_100g || 0) * factor;
          totalFats += (p.fat_100g || 0) * factor;
          totalCarbs += (p.carbohydrates_100g || 0) * factor;
        });

        await databaseService.saveDailyStats({
          date: today,
          calories: totalCalories,
          proteins: totalProteins,
          fats: totalFats,
          carbs: totalCarbs,
          products,
        });
      }
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEndReached = () => {
    if (hasMore && !loading && searchQuery.trim()) {
      setPage((prev) => prev + 1);
      handleSearch(searchQuery, page + 1);
    }
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      onPress={() => setSelectedProduct(item)}
    />
  );

  const renderEmpty = () => {
    if (loading) {
      return null;
    }
    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }
    if (!searchQuery.trim()) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Введите название продукта для поиска</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1976d2', '#1565c0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <Text style={styles.headerTitle}>🔍 Поиск продуктов</Text>
        <Text style={styles.headerSubtitle}>Анализируйте питание</Text>
      </LinearGradient>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <MaterialCommunityIcons name="magnify" size={24} color="#1976d2" />
          <TextInput
            style={styles.searchInput}
            placeholder="Введите название продукта..."
            placeholderTextColor="#ccc"
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setPage(1);
              handleSearch(text, 1);
            }}
          />
        </View>
      </View>

      {loading && products.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1976d2" />
          <Text style={styles.loadingText}>Загрузка...</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item, index) => `${item.code}-${index}`}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          ListEmptyComponent={renderEmpty}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && products.length > 0 ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#1976d2" />
              </View>
            ) : null
          }
        />
      )}

      {/* Modal для деталей продукта */}
      <Modal
        visible={selectedProduct !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onAddToDaily={handleAddToDaily}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    color: '#666',
    fontSize: 14,
  },
  columnWrapper: {
    paddingHorizontal: 8,
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  errorText: {
    fontSize: 14,
    color: '#f44336',
    textAlign: 'center',
    lineHeight: 20,
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});

export default SearchScreen;
