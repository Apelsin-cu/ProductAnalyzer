import * as SQLite from 'expo-sqlite';
import { SavedProduct, DailyStats } from '../types/Product';

const dbName = 'productanalyzer.db';

export const initDatabase = async () => {
  try {
    const db = await SQLite.openDatabaseAsync(dbName);
    
    // Создаём таблицу сохранённых продуктов
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS saved_products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code TEXT NOT NULL,
        product_name TEXT NOT NULL,
        brands TEXT,
        categories TEXT,
        image_front_url TEXT,
        energy_kcal_100g REAL,
        proteins_100g REAL,
        fat_100g REAL,
        carbohydrates_100g REAL,
        fiber_100g REAL,
        sugars_100g REAL,
        salt_100g REAL,
        ingredients_text TEXT,
        allergens_tags TEXT,
        nutriscore_grade TEXT,
        saved_at TEXT NOT NULL,
        serving_size REAL,
        quantity REAL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Создаём таблицу дневной статистики
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS daily_stats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL UNIQUE,
        calories REAL DEFAULT 0,
        proteins REAL DEFAULT 0,
        fats REAL DEFAULT 0,
        carbs REAL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    return db;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

export const databaseService = {
  /**
   * Сохранить продукт локально
   */
  saveProduct: async (product: SavedProduct): Promise<number> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      const result = await db.runAsync(
        `INSERT INTO saved_products (
          code, product_name, brands, categories, image_front_url,
          energy_kcal_100g, proteins_100g, fat_100g, carbohydrates_100g,
          fiber_100g, sugars_100g, salt_100g, ingredients_text,
          allergens_tags, nutriscore_grade, saved_at, serving_size, quantity
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.code,
          product.product_name,
          product.brands || null,
          product.categories || null,
          product.image_front_url || null,
          product.energy_kcal_100g || null,
          product.proteins_100g || null,
          product.fat_100g || null,
          product.carbohydrates_100g || null,
          product.fiber_100g || null,
          product.sugars_100g || null,
          product.salt_100g || null,
          product.ingredients_text || null,
          JSON.stringify(product.allergens_tags || []),
          product.nutriscore_grade || null,
          product.savedAt,
          product.servingSize || null,
          product.quantity || null,
        ]
      );
      return result.lastInsertRowId;
    } catch (error) {
      console.error('Error saving product:', error);
      throw error;
    }
  },

  /**
   * Получить все сохранённые продукты
   */
  getAllProducts: async (): Promise<SavedProduct[]> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      const products = await db.getAllAsync(
        'SELECT * FROM saved_products ORDER BY created_at DESC'
      );
      return products.map((p: any) => ({
        ...p,
        allergens_tags: p.allergens_tags ? JSON.parse(p.allergens_tags) : [],
        savedAt: p.saved_at,
        servingSize: p.serving_size,
        quantity: p.quantity,
      }));
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  },

  /**
   * Получить продукты за день
   */
  getProductsByDate: async (date: string): Promise<SavedProduct[]> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      const products = await db.getAllAsync(
        'SELECT * FROM saved_products WHERE DATE(saved_at) = ? ORDER BY saved_at DESC',
        [date]
      );
      return products.map((p: any) => ({
        ...p,
        allergens_tags: p.allergens_tags ? JSON.parse(p.allergens_tags) : [],
        savedAt: p.saved_at,
        servingSize: p.serving_size,
        quantity: p.quantity,
      }));
    } catch (error) {
      console.error('Error getting products by date:', error);
      return [];
    }
  },

  /**
   * Удалить продукт
   */
  deleteProduct: async (id: number): Promise<void> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      await db.runAsync('DELETE FROM saved_products WHERE id = ?', [id]);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },

  /**
   * Сохранить статистику дня
   */
  saveDailyStats: async (stats: DailyStats): Promise<number> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      await db.runAsync(
        'DELETE FROM daily_stats WHERE date = ?',
        [stats.date]
      );
      
      const result = await db.runAsync(
        `INSERT INTO daily_stats (date, calories, proteins, fats, carbs)
         VALUES (?, ?, ?, ?, ?)`,
        [stats.date, stats.calories, stats.proteins, stats.fats, stats.carbs]
      );
      return result.lastInsertRowId;
    } catch (error) {
      console.error('Error saving daily stats:', error);
      throw error;
    }
  },

  /**
   * Получить статистику дня
   */
  getDailyStats: async (date: string): Promise<DailyStats | null> => {
    const db = await SQLite.openDatabaseAsync(dbName);
    try {
      const stats = await db.getFirstAsync<any>(
        'SELECT * FROM daily_stats WHERE date = ?',
        [date]
      );
      
      if (!stats) return null;
      
      const products = await databaseService.getProductsByDate(date);
      
      return {
        id: stats.id,
        date: stats.date,
        calories: stats.calories,
        proteins: stats.proteins,
        fats: stats.fats,
        carbs: stats.carbs,
        products,
      };
    } catch (error) {
      console.error('Error getting daily stats:', error);
      return null;
    }
  },
};
