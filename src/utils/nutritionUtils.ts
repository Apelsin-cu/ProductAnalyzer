import { Product, NutritionQuality } from '../types/Product';

/**
 * Расчёт качества продукта (0-100)
 */
export const calculateQualityScore = (product: Product): number => {
  if (!product.nutriscore_grade && !product.energy_kcal_100g) {
    return 50; // Значение по умолчанию
  }

  let score = 50; // Базовый балл

  // Штраф за высокую калорийность (>200 ккал на 100g)
  if (product.energy_kcal_100g && product.energy_kcal_100g > 200) {
    score -= Math.min(10, (product.energy_kcal_100g - 200) / 20);
  }

  // Штраф за высокое содержание сахара (>15g на 100g)
  if (product.sugars_100g && product.sugars_100g > 15) {
    score -= Math.min(10, (product.sugars_100g - 15) / 1.5);
  }

  // Штраф за высокое содержание соли (>1g на 100g)
  if (product.salt_100g && product.salt_100g > 1) {
    score -= Math.min(10, (product.salt_100g - 1) * 10);
  }

  // Штраф за низкое содержание белков (<5g на 100g)
  if (product.proteins_100g && product.proteins_100g < 5) {
    score -= Math.min(5, (5 - product.proteins_100g) / 2);
  }

  // Бонус за высокое содержание клетчатки (>3g на 100g)
  if (product.fiber_100g && product.fiber_100g > 3) {
    score += Math.min(10, (product.fiber_100g - 3) * 2);
  }

  // Штраф в зависимости от Nutriscore
  const nutriscoreGrade = product.nutriscore_grade?.toLowerCase();
  if (nutriscoreGrade === 'e') score -= 20;
  else if (nutriscoreGrade === 'd') score -= 15;
  else if (nutriscoreGrade === 'c') score -= 5;
  else if (nutriscoreGrade === 'a') score += 10;

  return Math.max(0, Math.min(100, score));
};

/**
 * Получить рекомендацию на основе качества
 */
export const getQualityRecommendation = (score: number, nutriscoreGrade?: string): string => {
  if (nutriscoreGrade === 'a') {
    return 'Отличный выбор! Продукт высокого качества.';
  }
  if (nutriscoreGrade === 'b' || score >= 70) {
    return 'Хороший выбор. Продукт имеет хорошую питательную ценность.';
  }
  if (nutriscoreGrade === 'c' || score >= 50) {
    return 'Среднее качество. Рекомендуется употреблять в умеренных количествах.';
  }
  if (nutriscoreGrade === 'd' || score >= 30) {
    return 'Низкое качество. Рекомендуется ограничить потребление.';
  }
  return 'Низкое качество. Минимизируйте потребление этого продукта.';
};

/**
 * Получить полный анализ качества
 */
export const getNutritionQuality = (product: Product): NutritionQuality => {
  const score = calculateQualityScore(product);
  let grade = 'C';

  if (score >= 85) grade = 'A';
  else if (score >= 70) grade = 'B';
  else if (score >= 50) grade = 'C';
  else if (score >= 30) grade = 'D';
  else grade = 'E';

  return {
    score: Math.round(score),
    grade,
    recommendation: getQualityRecommendation(score, product.nutriscore_grade),
  };
};

/**
 * Расчёт макронутриентов для определённой порции
 */
export const calculateNutrients = (
  product: Product,
  servingSize: number = 100
) => {
  const factor = servingSize / 100;

  return {
    calories: Math.round((product.energy_kcal_100g || 0) * factor),
    proteins: Math.round((product.proteins_100g || 0) * factor * 10) / 10,
    fats: Math.round((product.fat_100g || 0) * factor * 10) / 10,
    carbs: Math.round((product.carbohydrates_100g || 0) * factor * 10) / 10,
    fiber: Math.round((product.fiber_100g || 0) * factor * 10) / 10,
    sugars: Math.round((product.sugars_100g || 0) * factor * 10) / 10,
    salt: Math.round((product.salt_100g || 0) * factor * 100) / 100,
  };
};

/**
 * Получить цвет для оценки качества
 */
export const getQualityColor = (grade: string): string => {
  switch (grade?.toLowerCase()) {
    case 'a':
      return '#4CAF50'; // Green
    case 'b':
      return '#8BC34A'; // Light Green
    case 'c':
      return '#FFC107'; // Amber
    case 'd':
      return '#FF9800'; // Orange
    case 'e':
      return '#F44336'; // Red
    default:
      return '#757575'; // Gray
  }
};

/**
 * Получить соответствие аллергенам
 */
export const checkAllergenMatch = (
  productAllergens: string[] | undefined,
  userAllergens: string[]
): string[] => {
  if (!productAllergens) return [];
  return productAllergens.filter((allergen) =>
    userAllergens.some((userAllergen) =>
      allergen.toLowerCase().includes(userAllergen.toLowerCase())
    )
  );
};
