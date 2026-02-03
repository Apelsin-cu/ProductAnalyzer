import axios from 'axios';
import { Product, SearchResponse } from '../types/Product';

const BASE_URL = 'https://world.openfoodfacts.org/api/v2';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const openFoodFactsAPI = {
  /**
   * Поиск продуктов по названию
   */
  searchProducts: async (query: string, page: number = 1, pageSize: number = 20): Promise<SearchResponse> => {
    try {
      const response = await apiClient.get('/cgi/search', {
        params: {
          q: query,
          pageSize,
          page,
          fields: [
            'code',
            'product_name',
            'brands',
            'categories',
            'image_front_url',
            'energy_kcal_100g',
            'proteins_100g',
            'fat_100g',
            'carbohydrates_100g',
            'fiber_100g',
            'sugars_100g',
            'salt_100g',
            'ingredients_text',
            'allergens_tags',
            'nutriscore_grade',
          ].join(','),
        },
      });

      return {
        products: response.data.products || [],
        count: response.data.count || 0,
        page: response.data.page || page,
        page_size: response.data.page_size || pageSize,
      };
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  },

  /**
   * Получить информацию о продукте по штрихкоду
   */
  getProductByCode: async (code: string): Promise<Product | null> => {
    try {
      const response = await apiClient.get(`/product/${code}`, {
        params: {
          fields: [
            'code',
            'product_name',
            'brands',
            'categories',
            'image_front_url',
            'energy_kcal_100g',
            'proteins_100g',
            'fat_100g',
            'carbohydrates_100g',
            'fiber_100g',
            'sugars_100g',
            'salt_100g',
            'ingredients_text',
            'allergens_tags',
            'nutriscore_grade',
          ].join(','),
        },
      });

      if (response.data.product) {
        return response.data.product;
      }
      return null;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  },
};
