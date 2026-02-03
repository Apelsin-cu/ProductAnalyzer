import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Card } from 'react-native-paper';
import { Product } from '../types/Product';
import { getNutritionQuality, getQualityColor } from '../utils/nutritionUtils';

interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
  onLongPress?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onLongPress,
}) => {
  const quality = getNutritionQuality(product);
  const qualityColor = getQualityColor(quality.grade);
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - 32) / 2;

  return (
    <TouchableOpacity
      onPress={() => onPress?.(product)}
      onLongPress={() => onLongPress?.(product)}
      activeOpacity={0.7}
    >
      <Card style={[styles.card, { width: cardWidth }]}>
        {product.image_front_url ? (
          <Image
            source={{ uri: product.image_front_url }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>Нет изображения</Text>
          </View>
        )}

        <View style={styles.qualityBadge}>
          <View
            style={[styles.qualityScore, { backgroundColor: qualityColor }]}
          >
            <Text style={styles.qualityScoreText}>{quality.grade}</Text>
          </View>
          <Text style={styles.qualityValue}>{quality.score}</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.productName} numberOfLines={2}>
            {product.product_name}
          </Text>

          {product.brands && (
            <Text style={styles.brand} numberOfLines={1}>
              {product.brands}
            </Text>
          )}

          <View style={styles.nutsRow}>
            {product.energy_kcal_100g && (
              <View style={styles.nutItem}>
                <Text style={styles.nutValue}>
                  {Math.round(product.energy_kcal_100g)}
                </Text>
                <Text style={styles.nutLabel}>ккал</Text>
              </View>
            )}
            {product.proteins_100g && (
              <View style={styles.nutItem}>
                <Text style={styles.nutValue}>
                  {product.proteins_100g.toFixed(1)}
                </Text>
                <Text style={styles.nutLabel}>Б</Text>
              </View>
            )}
            {product.fat_100g && (
              <View style={styles.nutItem}>
                <Text style={styles.nutValue}>
                  {product.fat_100g.toFixed(1)}
                </Text>
                <Text style={styles.nutLabel}>Ж</Text>
              </View>
            )}
            {product.carbohydrates_100g && (
              <View style={styles.nutItem}>
                <Text style={styles.nutValue}>
                  {product.carbohydrates_100g.toFixed(1)}
                </Text>
                <Text style={styles.nutLabel}>У</Text>
              </View>
            )}
          </View>

          {product.nutriscore_grade && (
            <View style={styles.nutriscoreContainer}>
              <Text style={styles.nutriscoreLabel}>Nutriscore:</Text>
              <Text
                style={[
                  styles.nutriscore,
                  { color: getQualityColor(product.nutriscore_grade) },
                ]}
              >
                {product.nutriscore_grade.toUpperCase()}
              </Text>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#f5f5f5',
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#999',
    fontSize: 12,
  },
  qualityBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  qualityScore: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qualityScoreText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  qualityValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
  },
  content: {
    padding: 12,
  },
  productName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  brand: {
    fontSize: 11,
    color: '#888',
    marginBottom: 8,
  },
  nutsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    backgroundColor: '#fafafa',
    marginHorizontal: -12,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  nutItem: {
    alignItems: 'center',
    flex: 1,
  },
  nutValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B5FFF',
  },
  nutLabel: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  nutriscoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#f0f0f0',
  },
  nutriscoreLabel: {
    fontSize: 11,
    color: '#888',
  },
  nutriscore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6B5FFF',
  },
});

export default ProductCard;
