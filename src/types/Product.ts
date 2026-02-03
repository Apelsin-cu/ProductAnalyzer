export interface Product {
  code: string;
  product_name: string;
  brands?: string;
  categories?: string;
  image_front_url?: string;
  energy_kcal_100g?: number;
  proteins_100g?: number;
  fat_100g?: number;
  carbohydrates_100g?: number;
  fiber_100g?: number;
  sugars_100g?: number;
  salt_100g?: number;
  ingredients_text?: string;
  allergens_tags?: string[];
  nutriscore_grade?: string;
}

export interface SearchResponse {
  products: Product[];
  count: number;
  page: number;
  page_size: number;
}

export interface SavedProduct extends Product {
  id?: number;
  savedAt: string;
  servingSize?: number;
  quantity?: number;
}

export interface DailyStats {
  id?: number;
  date: string;
  calories: number;
  proteins: number;
  fats: number;
  carbs: number;
  products: SavedProduct[];
}

export interface NutritionQuality {
  score: number;
  grade: string;
  recommendation: string;
}
