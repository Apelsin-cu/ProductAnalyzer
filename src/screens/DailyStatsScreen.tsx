import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { databaseService } from '../services/databaseService';
import { SavedProduct, DailyStats } from '../types/Product';
import { calculateNutrients } from '../utils/nutritionUtils';

const DailyStatsScreen: React.FC = () => {
  const [dailyStats, setDailyStats] = useState<DailyStats | null>(null);
  const [products, setProducts] = useState<SavedProduct[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];
  const screenWidth = Dimensions.get('window').width;

  const loadDailyStats = async () => {
    try {
      const stats = await databaseService.getDailyStats(today);
      setDailyStats(stats);

      if (stats) {
        setProducts(stats.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error loading daily stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDailyStats();
    const interval = setInterval(loadDailyStats, 5000); // Обновляем каждые 5 сек
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDailyStats();
    setRefreshing(false);
  };

  const handleDeleteProduct = (productId?: number) => {
    if (!productId) return;

    Alert.alert(
      'Удалить продукт',
      'Вы уверены?',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await databaseService.deleteProduct(productId);
              await loadDailyStats();
            } catch (error) {
              console.error('Error deleting product:', error);
              Alert.alert('Ошибка', 'Не удалось удалить продукт');
            }
          },
        },
      ]
    );
  };

  const dailyCalorieLimit = 2500;
  const dailyProteinTarget = 75;
  const dailyFatTarget = 70;
  const dailyCarbTarget = 300;

  const caloriePercentage = dailyStats
    ? (dailyStats.calories / dailyCalorieLimit) * 100
    : 0;
  const proteinPercentage = dailyStats
    ? (dailyStats.proteins / dailyProteinTarget) * 100
    : 0;
  const fatPercentage = dailyStats
    ? (dailyStats.fats / dailyFatTarget) * 100
    : 0;
  const carbPercentage = dailyStats
    ? (dailyStats.carbs / dailyCarbTarget) * 100
    : 0;

  const renderStatCard = (
    label: string,
    current: number,
    target: number,
    percentage: number,
    unit: string
  ) => {
    const isExceeded = percentage > 100;
    const color = isExceeded ? '#f44336' : percentage > 80 ? '#ff9800' : '#4CAF50';

    return (
      <View style={[styles.statCard, { width: (screenWidth - 32) / 2 }]}>
        <Text style={styles.statLabel}>{label}</Text>
        <Text style={[styles.statValue, { color }]}>
          {current}
          <Text style={styles.statUnit}>{unit}</Text>
        </Text>
        <Text style={styles.statTarget}>Цель: {target}{unit}</Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: color,
                width: `${Math.min(percentage, 100)}%`,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>{Math.round(percentage)}%</Text>
      </View>
    );
  };

  const renderProductItem = ({ item }: { item: SavedProduct }) => {
    const nutrients = calculateNutrients(item, item.servingSize || 100);

    return (
      <View style={styles.productItem}>
        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.product_name}
          </Text>
          <Text style={styles.productBrand} numberOfLines={1}>
            {item.brands || 'Без бренда'}
          </Text>
          <Text style={styles.productServing}>
            Порция: {item.servingSize || 100}г
          </Text>
        </View>

        <View style={styles.productNutrients}>
          <View style={styles.nutrientItem}>
            <Text style={styles.nutrientLabel}>Ккал</Text>
            <Text style={styles.nutrientNumber}>{nutrients.calories}</Text>
          </View>
          <View style={styles.nutrientItem}>
            <Text style={styles.nutrientLabel}>Б</Text>
            <Text style={styles.nutrientNumber}>{nutrients.proteins}</Text>
          </View>
          <View style={styles.nutrientItem}>
            <Text style={styles.nutrientLabel}>Ж</Text>
            <Text style={styles.nutrientNumber}>{nutrients.fats}</Text>
          </View>
          <View style={styles.nutrientItem}>
            <Text style={styles.nutrientLabel}>У</Text>
            <Text style={styles.nutrientNumber}>{nutrients.carbs}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDeleteProduct(item.id)}
        >
          <Text style={styles.deleteButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        ListHeaderComponent={
          <View>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerGradient}
            >
              <Text style={styles.headerTitle}>📊 Статистика</Text>
              <Text style={styles.headerSubtitle}>{new Date(today).toLocaleDateString('ru-RU')}</Text>
            </LinearGradient>

            <View style={styles.content}>
              {/* Статистика */}
              <View style={styles.statsGrid}>
                {renderStatCard(
                  'Калории',
                  Math.round(dailyStats?.calories || 0),
                  dailyCalorieLimit,
                  caloriePercentage,
                  'ккал'
                )}
                {renderStatCard(
                  'Белки',
                  Math.round((dailyStats?.proteins || 0) * 10) / 10,
                  dailyProteinTarget,
                  proteinPercentage,
                  'г'
                )}
                {renderStatCard(
                  'Жиры',
                  Math.round((dailyStats?.fats || 0) * 10) / 10,
                  dailyFatTarget,
                  fatPercentage,
                  'г'
                )}
                {renderStatCard(
                  'Углеводы',
                  Math.round((dailyStats?.carbs || 0) * 10) / 10,
                  dailyCarbTarget,
                  carbPercentage,
                  'г'
                )}
              </View>

              <View style={styles.productsHeader}>
                <Text style={styles.productsTitle}>
                  📝 Продукты ({products.length})
                </Text>
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              📊 Продукты пока не добавлены
            </Text>
            <Text style={styles.emptySubtext}>
              Используйте вкладку "Поиск" для добавления продуктов
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
    color: 'rgba(255,255,255,0.9)',
  },
  content: {
    padding: 16,
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 2,
  },
  statTarget: {
    fontSize: 11,
    color: '#999',
    marginBottom: 6,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 10,
    color: '#999',
  },
  productsHeader: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  productsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  productItem: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productBrand: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  productServing: {
    fontSize: 10,
    color: '#666',
    fontStyle: 'italic',
  },
  productNutrients: {
    flexDirection: 'row',
    gap: 8,
    marginRight: 8,
  },
  nutrientItem: {
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
  },
  nutrientLabel: {
    fontSize: 9,
    color: '#999',
  },
  nutrientNumber: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1976d2',
    marginTop: 2,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffebee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#f44336',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    minHeight: 300,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default DailyStatsScreen;
