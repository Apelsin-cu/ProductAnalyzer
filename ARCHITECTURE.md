# 🏛️ Архитектура приложения

## Диаграмма потока данных

```
┌─────────────────────────────────────────────────────────────┐
│                    ПОЛЬЗОВАТЕЛЬ                              │
│                  (Android телефон)                           │
└────────────────────────┬────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
   ┌─────────┐    ┌─────────┐    ┌──────────┐
   │SearchUI │    │StatsUI  │    │Modals &  │
   │(React)  │    │(React)  │    │Details   │
   └────┬────┘    └────┬────┘    └────┬─────┘
        │              │              │
        └──────────────┼──────────────┘
                       ▼
        ┌──────────────────────────┐
        │   App Navigation Stack   │
        │ (React Navigation v7)    │
        └──────────┬───────────────┘
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
   ┌─────────┐          ┌──────────┐
   │Search   │          │Daily     │
   │Screen   │          │Stats     │
   │Component│          │Screen    │
   └────┬────┘          └────┬─────┘
        │                     │
        └─────────┬───────────┘
                  ▼
      ┌───────────────────────────┐
      │ Business Logic / Utils    │
      │ (TypeScript functions)    │
      │ - nutritionUtils.ts       │
      │ - API handling            │
      │ - Data calculations       │
      └───────────┬───────────────┘
                  │
        ┌─────────┴──────────┐
        ▼                    ▼
   ┌──────────────┐   ┌─────────────────┐
   │ OpenFood     │   │ SQLite Database │
   │ Facts API v2 │   │ (Local Storage) │
   │ (REST)       │   │                 │
   └──────────────┘   └─────────────────┘
        │                    │
        ▼                    ▼
   ┌──────────────┐   ┌─────────────────┐
   │ 3M+ Products │   │ saved_products  │
   │ Worldwide    │   │ daily_stats     │
   │ (Internet)   │   │ user_allergies  │
   └──────────────┘   └─────────────────┘
```

## Слои архитектуры

```
┌─────────────────────────────────────────────────────────────┐
│ PRESENTATION LAYER (UI - React Components)                  │
│ ├─ SearchScreen.tsx - интерфейс поиска                      │
│ ├─ DailyStatsScreen.tsx - экран статистики                  │
│ ├─ ProductCard.tsx - карточка в сетке                       │
│ └─ ProductDetails.tsx - модальное окно деталей              │
└─────────────────────────────────────────────────────────────┘
                         ▲
                         │
┌─────────────────────────────────────────────────────────────┐
│ APPLICATION LAYER (State & Navigation)                      │
│ ├─ App.tsx - главный компонент с навигацией                 │
│ ├─ React Navigation - роутинг                               │
│ └─ React Hooks - управление состоянием                      │
└─────────────────────────────────────────────────────────────┘
                         ▲
                         │
┌─────────────────────────────────────────────────────────────┐
│ BUSINESS LOGIC LAYER                                        │
│ ├─ nutritionUtils.ts - расчеты макросов                     │
│ │  ├─ calculateQualityScore() - оценка продукта             │
│ │  ├─ calculateNutrients() - пересчет на порцию             │
│ │  └─ checkAllergenMatch() - проверка аллергенов            │
│ └─ Type definitions - Product.ts                            │
└─────────────────────────────────────────────────────────────┘
                         ▲
                         │
┌─────────────────────────────────────────────────────────────┐
│ DATA ACCESS LAYER (Services)                                │
│ ├─ openFoodFactsAPI.ts - REST клиент                        │
│ │  ├─ searchProducts() - поиск по названию                  │
│ │  └─ getProductByCode() - по штрих-коду                    │
│ └─ databaseService.ts - SQLite операции                     │
│    ├─ saveProduct() - сохранить в БД                        │
│    ├─ getDailyStats() - получить статистику                │
│    └─ deleteProduct() - удалить продукт                     │
└─────────────────────────────────────────────────────────────┘
                         ▲
                         │
┌─────────────────────────────────────────────────────────────┐
│ EXTERNAL SERVICES                                           │
│ ├─ OpenFoodFacts API (REST) - данные о продуктах            │
│ └─ SQLite Database - локальное хранилище                    │
└─────────────────────────────────────────────────────────────┘
```

## Компоненты и их взаимодействие

### SearchScreen.tsx
```
┌─────────────────────────────────────────────┐
│ SearchScreen Component                      │
├─────────────────────────────────────────────┤
│ State:                                      │
│ - products: Product[]                       │
│ - searchQuery: string                       │
│ - loading: boolean                          │
│ - currentPage: number                       │
├─────────────────────────────────────────────┤
│ Lifecycle:                                  │
│ - useEffect: инициализация                  │
│ - onSearch: вызов API при изменении текста │
│ - onLoadMore: пагинация                     │
├─────────────────────────────────────────────┤
│ Functions:                                  │
│ - handleSearch() → searchProducts() API     │
│ - handleProductPress() → открыть Modal      │
│ - handleAddProduct() → databaseService      │
├─────────────────────────────────────────────┤
│ Rendering:                                  │
│ - FlatList с ProductCard компонентами      │
│ - ProductDetails Modal при клике            │
│ - Loading индикатор                        │
└─────────────────────────────────────────────┘
```

### DailyStatsScreen.tsx
```
┌──────────────────────────────────────┐
│ DailyStatsScreen Component           │
├──────────────────────────────────────┤
│ State:                               │
│ - dailyStats: DailyStats | null      │
│ - products: SavedProduct[]           │
│ - loading: boolean                   │
├──────────────────────────────────────┤
│ Data Sources:                        │
│ - databaseService.getDailyStats()    │
│ - Обновляется каждые 5 секунд        │
├──────────────────────────────────────┤
│ Calculations:                        │
│ - caloriePercentage = (cal/2500)*100 │
│ - proteinPercentage = (protein/75)*100│
│ - fatPercentage = (fat/70)*100       │
│ - carbPercentage = (carbs/300)*100   │
├──────────────────────────────────────┤
│ UI Elements:                         │
│ - Stat Cards с Progress Bars         │
│ - Product List                       │
│ - Delete Button для каждого          │
└──────────────────────────────────────┘
```

### ProductDetails.tsx
```
┌──────────────────────────────────────┐
│ ProductDetails Modal                 │
├──────────────────────────────────────┤
│ Props:                               │
│ - product: Product                   │
│ - visible: boolean                   │
│ - onClose: () => void                │
│ - onAddProduct: (size) => void        │
├──────────────────────────────────────┤
│ Functionality:                       │
│ - Показывает полные детали           │
│ - Размер порции (slider)             │
│ - Пересчет макросов (Hooks)          │
│ - Проверка аллергенов                │
│ - Кнопка "Добавить в рацион"         │
└──────────────────────────────────────┘
```

## Data Flow - Поиск продукта

```
1. Пользователь вводит текст в SearchScreen
   │
   ├─ handleSearch(text)
   │
2. Вызывается openFoodFactsAPI.searchProducts()
   │
   ├─ Axios.get("https://world.openfoodfacts.org/api/v2/search")
   │
3. API возвращает JSON с продуктами
   │
   ├─ parseResponse(data)
   ├─ Маппинг на Product interface
   │
4. Результаты отображаются в FlatList
   │
   ├─ renderItem(product) → ProductCard
   │
5. Пользователь нажимает на карточку
   │
   ├─ showModal(product)
   ├─ Открывается ProductDetails
   │
6. Пользователь нажимает "Добавить"
   │
   ├─ handleAddProduct(product, servingSize)
   ├─ databaseService.saveProduct()
   ├─ Сохранить в SQLite (saved_products)
   ├─ Обновить дневную статистику (daily_stats)
   │
7. DailyStatsScreen обновляется автоматически
   │
   ├─ useEffect: getDailyStats()
   ├─ Отобразить обновленную статистику
```

## API Интеграция

```
┌─────────────────────────────────────────┐
│ openFoodFactsAPI.ts                     │
├─────────────────────────────────────────┤
│ Axios Instance                          │
│ └─ baseURL: world.openfoodfacts.org/... │
│ └─ timeout: 10000ms                     │
│ └─ headers: User-Agent, etc             │
├─────────────────────────────────────────┤
│ Functions:                              │
│                                         │
│ searchProducts(query, page, size)       │
│ ├─ GET /api/v2/search                   │
│ ├─ Params: q, page, page_size           │
│ └─ Returns: SearchResponse              │
│                                         │
│ getProductByCode(code)                  │
│ ├─ GET /api/v2/product/{code}           │
│ └─ Returns: Product                     │
│                                         │
│ Error Handling:                         │
│ ├─ 404: Product not found               │
│ ├─ 429: Rate limited (wait & retry)     │
│ └─ Network: Offline fallback            │
└─────────────────────────────────────────┘
```

## Database Schema

```
SQLite Database: ProductAnalyzer.db

Table: saved_products
├─ id (PRIMARY KEY, INTEGER)
├─ product_name (TEXT)
├─ brands (TEXT)
├─ image_url (TEXT)
├─ energy_kcal_100g (REAL)
├─ proteins_100g (REAL)
├─ fat_100g (REAL)
├─ carbohydrates_100g (REAL)
├─ servingSize (INTEGER)
├─ date_added (TEXT - ISO 8601)
└─ nutriscore_grade (TEXT)

Table: daily_stats
├─ id (PRIMARY KEY, INTEGER)
├─ date (TEXT - YYYY-MM-DD)
├─ calories (REAL)
├─ proteins (REAL)
├─ fats (REAL)
├─ carbs (REAL)
└─ product_ids (TEXT - JSON array)
```

## Type Safety (TypeScript)

```typescript
// src/types/Product.ts

interface Product {
  id: string;
  product_name: string;
  brands?: string;
  energy_kcal_100g?: number;
  proteins_100g?: number;
  fat_100g?: number;
  carbohydrates_100g?: number;
  nutriscore_grade?: string;
  image_front_url?: string;
  ingredients_text?: string;
  allergens?: string;
}

interface DailyStats {
  date: string;
  calories: number;
  proteins: number;
  fats: number;
  carbs: number;
  products: SavedProduct[];
}

interface SavedProduct extends Product {
  id?: number;
  servingSize: number;
  date_added: string;
}
```

## Performance Considerations

```
┌─────────────────────────────────────────┐
│ Оптимизация производительности          │
├─────────────────────────────────────────┤
│ 1. FlatList Rendering                   │
│    - renderItem: отправляет только      │
│      видимые items (virtualizing)        │
│    - keyExtractor: уникальные ключи     │
│    - maxToRenderPerBatch: 10             │
│                                         │
│ 2. API Calls                            │
│    - Кэширование результатов            │
│    - Дебоунсинг поиска (300ms)         │
│    - Пагинация (20 items за раз)       │
│                                         │
│ 3. SQLite Queries                       │
│    - Индексирование по date             │
│    - Batch inserts                      │
│    - Подготовленные запросы             │
│                                         │
│ 4. UI Updates                           │
│    - useCallback для функций            │
│    - useMemo для вычислений             │
│    - React.memo для компонентов         │
└─────────────────────────────────────────┘
```

---

**Архитектура спроектирована для масштабируемости, производительности и легкого расширения новых функций!**
