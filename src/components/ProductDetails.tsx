import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  Dimensions,
} from 'react-native';
import { Product } from '../types/Product';
import {
  getNutritionQuality,
  getQualityColor,
  calculateNutrients,
  checkAllergenMatch,
} from '../utils/nutritionUtils';

interface ProductDetailsProps {
  product: Product;
  onAddToDaily?: (product: Product, servingSize: number) => void;
  onClose?: () => void;
  userAllergens?: string[];
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onAddToDaily,
  onClose,
  userAllergens = [],
}) => {
  const [servingSize, setServingSize] = useState(100);
  const quality = getNutritionQuality(product);
  const qualityColor = getQualityColor(quality.grade);
  const nutrients = calculateNutrients(product, servingSize);
  const matchingAllergens = checkAllergenMatch(
    product.allergens_tags,
    userAllergens
  );
  const screenWidth = Dimensions.get('window').width;

  const servingSizes = [50, 100, 150, 200, 250];

  const handleAddToDaily = () => {
    if (onAddToDaily) {
      onAddToDaily(product, servingSize);
      Alert.alert('Успешно', `Добавлено к вашему рациону (${servingSize}г)`);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header с изображением и закрытием */}
      <View style={styles.headerContainer}>
        {product.image_front_url ? (
          <Image
            source={{ uri: product.image_front_url }}
            style={styles.headerImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.headerImagePlaceholder}>
            <Text style={styles.placeholderText}>Нет изображения</Text>
          </View>
        )}

        <View style={styles.qualityBadge}>
          <View
            style={[styles.qualityCircle, { backgroundColor: qualityColor }]}
          >
            <Text style={styles.qualityGrade}>{quality.grade}</Text>
          </View>
          <View style={styles.qualityInfo}>
            <Text style={styles.qualityScore}>{quality.score}/100</Text>
            <Text style={styles.qualityTitle}>Оценка качества</Text>
          </View>
        </View>
      </View>

      {/* Основная информация */}
      <View style={styles.content}>
        <Text style={styles.productName}>{product.product_name}</Text>

        {product.brands && (
          <Text style={styles.brand}>Бренд: {product.brands}</Text>
        )}

        {product.categories && (
          <Text style={styles.category}>Категория: {product.categories}</Text>
        )}

        {/* Nutriscore */}
        {product.nutriscore_grade && (
          <View style={styles.nutriscoreSection}>
            <Text style={styles.sectionTitle}>Nutriscore</Text>
            <View
              style={[
                styles.nutriscoreBadge,
                { backgroundColor: getQualityColor(product.nutriscore_grade) },
              ]}
            >
              <Text style={styles.nutriscoreText}>
                {product.nutriscore_grade.toUpperCase()}
              </Text>
            </View>
          </View>
        )}

        {/* Рекомендация */}
        <View style={styles.recommendationSection}>
          <Text style={styles.sectionTitle}>Рекомендация</Text>
          <Text style={styles.recommendation}>{quality.recommendation}</Text>
        </View>

        {/* Размер порции */}
        <View style={styles.servingSection}>
          <Text style={styles.sectionTitle}>Выберите размер порции</Text>
          <View style={styles.servingSizeButtons}>
            {servingSizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.servingSizeButton,
                  servingSize === size && styles.servingSizeButtonActive,
                ]}
                onPress={() => setServingSize(size)}
              >
                <Text
                  style={[
                    styles.servingSizeText,
                    servingSize === size && styles.servingSizeTextActive,
                  ]}
                >
                  {size}г
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Макронутриенты */}
        <View style={styles.nutrientsSection}>
          <Text style={styles.sectionTitle}>Питательная ценность ({servingSize}г)</Text>
          <View style={styles.nutrientsGrid}>
            <View style={styles.nutrientCard}>
              <Text style={styles.nutrientValue}>{nutrients.calories}</Text>
              <Text style={styles.nutrientLabel}>ккал</Text>
            </View>
            <View style={styles.nutrientCard}>
              <Text style={styles.nutrientValue}>{nutrients.proteins}</Text>
              <Text style={styles.nutrientLabel}>Белки (г)</Text>
            </View>
            <View style={styles.nutrientCard}>
              <Text style={styles.nutrientValue}>{nutrients.fats}</Text>
              <Text style={styles.nutrientLabel}>Жиры (г)</Text>
            </View>
            <View style={styles.nutrientCard}>
              <Text style={styles.nutrientValue}>{nutrients.carbs}</Text>
              <Text style={styles.nutrientLabel}>Углеводы (г)</Text>
            </View>
          </View>

          {nutrients.fiber > 0 && (
            <View style={styles.additionalNutrients}>
              <Text style={styles.additionalLabel}>
                Клетчатка: {nutrients.fiber}г
              </Text>
            </View>
          )}
          {nutrients.sugars > 0 && (
            <View style={styles.additionalNutrients}>
              <Text style={styles.additionalLabel}>
                Сахар: {nutrients.sugars}г
              </Text>
            </View>
          )}
          {nutrients.salt > 0 && (
            <View style={styles.additionalNutrients}>
              <Text style={styles.additionalLabel}>Соль: {nutrients.salt}г</Text>
            </View>
          )}
        </View>

        {/* Аллергены */}
        {product.allergens_tags && product.allergens_tags.length > 0 && (
          <View style={styles.allergensSection}>
            <Text style={styles.sectionTitle}>Аллергены</Text>
            <View style={styles.allergensList}>
              {product.allergens_tags.map((allergen, index) => (
                <View
                  key={index}
                  style={[
                    styles.allergenTag,
                    matchingAllergens.includes(allergen) &&
                      styles.allergenTagWarning,
                  ]}
                >
                  <Text
                    style={[
                      styles.allergenText,
                      matchingAllergens.includes(allergen) &&
                        styles.allergenTextWarning,
                    ]}
                  >
                    {allergen}
                  </Text>
                </View>
              ))}
            </View>
            {matchingAllergens.length > 0 && (
              <View style={styles.warningBox}>
                <Text style={styles.warningText}>
                  ⚠️ Обнаружены совпадения с вашими аллергенами!
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Ингредиенты */}
        {product.ingredients_text && (
          <View style={styles.ingredientsSection}>
            <Text style={styles.sectionTitle}>Ингредиенты</Text>
            <Text style={styles.ingredientsText}>{product.ingredients_text}</Text>
          </View>
        )}

        {/* Кнопка добавить в рацион */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToDaily}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Добавить в рацион</Text>
        </TouchableOpacity>

        {/* Кнопка закрытия */}
        {onClose && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.closeButtonText}>Закрыть</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    position: 'relative',
    backgroundColor: '#f5f5f5',
  },
  headerImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f5f5f5',
  },
  headerImagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#999',
    fontSize: 16,
  },
  qualityBadge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  qualityCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  qualityGrade: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  qualityInfo: {
    flex: 1,
  },
  qualityScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  qualityTitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  content: {
    padding: 16,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  brand: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  nutriscoreSection: {
    marginBottom: 16,
  },
  nutriscoreBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 8,
  },
  nutriscoreText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  recommendationSection: {
    backgroundColor: '#f0f4ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1976d2',
  },
  recommendation: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  servingSection: {
    marginBottom: 16,
  },
  servingSizeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  servingSizeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  servingSizeButtonActive: {
    borderColor: '#1976d2',
    backgroundColor: '#f0f4ff',
  },
  servingSizeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
  },
  servingSizeTextActive: {
    color: '#1976d2',
  },
  nutrientsSection: {
    marginBottom: 16,
  },
  nutrientsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  nutrientCard: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  nutrientValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  nutrientLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  additionalNutrients: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    marginTop: 12,
  },
  additionalLabel: {
    fontSize: 12,
    color: '#666',
  },
  allergensSection: {
    marginBottom: 16,
  },
  allergensList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  allergenTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  allergenTagWarning: {
    backgroundColor: '#fff3cd',
    borderColor: '#ff9800',
  },
  allergenText: {
    fontSize: 12,
    color: '#666',
  },
  allergenTextWarning: {
    color: '#ff9800',
    fontWeight: '600',
  },
  warningBox: {
    backgroundColor: '#fff3cd',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ff9800',
  },
  warningText: {
    fontSize: 12,
    color: '#ff9800',
    fontWeight: '600',
  },
  ingredientsSection: {
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
  },
  ingredientsText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ProductDetails;
