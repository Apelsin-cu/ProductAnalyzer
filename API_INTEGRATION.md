# 🌐 API Integration Guide - OpenFoodFacts

## Обзор

Product Analyzer использует **OpenFoodFacts API v2** - открытую базу данных о пищевых продуктах с более чем **3 млн продуктов** со всего мира.

## ✨ Почему OpenFoodFacts?

- ✅ **Бесплатная** - без ключей аутентификации
- ✅ **Открытая** - все данные доступны всем
- ✅ **Большая база** - 3+ млн продуктов
- ✅ **Многоязычная** - продукты со всего мира
- ✅ **Постоянно обновляется** - сообщество добавляет новые продукты
- ✅ **Для здоровья** - миссия - помочь людям питаться лучше

Официальный сайт: https://world.openfoodfacts.org/

## 📡 API Endpoints

### 1. Поиск продуктов по названию

```
GET https://world.openfoodfacts.org/api/v2/search?q={query}&page={page}&page_size={size}
```

**Параметры:**
- `q` - строка поиска (например: "молоко")
- `page` - номер страницы (0, 1, 2...)
- `page_size` - количество результатов на странице (20 по умолчанию)

**Пример запроса:**
```bash
curl "https://world.openfoodfacts.org/api/v2/search?q=молоко&page=0&page_size=20"
```

**Пример ответа:**
```json
{
  "count": 1245,
  "page": 0,
  "page_size": 20,
  "products": [
    {
      "id": "737628064144",
      "code": "4607033610130",
      "product_name": "Молоко коровье 3.2%",
      "brands": "Простоквашино",
      "categories": "Молочные продукты",
      "categories_tags": ["dairy"],
      "countries": "Russia",
      "energy_kcal_100g": 64,
      "proteins_100g": 3.2,
      "fat_100g": 3.2,
      "carbohydrates_100g": 4.7,
      "fiber_100g": 0,
      "sugars_100g": 4.7,
      "salt_100g": 0.1,
      "nutriscore_grade": "a",
      "nutriscore_score": 2,
      "image_front_url": "https://images.openfoodfacts.org/images/...",
      "ingredients_text": "молоко коровье",
      "allergens": "молоко"
    }
  ]
}
```

### 2. Получение продукта по штрих-коду

```
GET https://world.openfoodfacts.org/api/v2/product/{barcode}
```

**Параметры:**
- `barcode` - код продукта (например: "5900494012000")

**Пример запроса:**
```bash
curl "https://world.openfoodfacts.org/api/v2/product/5900494012000"
```

## 🔧 Использование в приложении

### Файл: `src/api/openFoodFactsAPI.ts`

```typescript
// Функция поиска
export async function searchProducts(
  query: string,
  page: number = 0,
  pageSize: number = 20
): Promise<SearchResponse> {
  // 1. Формирует URL с параметрами
  // 2. Отправляет GET запрос через Axios
  // 3. Парсит JSON ответ
  // 4. Возвращает массив продуктов
}

// Функция поиска по коду
export async function getProductByCode(
  code: string
): Promise<Product> {
  // 1. Формирует URL с кодом продукта
  // 2. Отправляет GET запрос
  // 3. Возвращает объект продукта
}
```

### Использование в SearchScreen

```typescript
// src/screens/SearchScreen.tsx

// Когда пользователь вводит текст:
const handleSearch = async (query: string) => {
  if (query.trim().length === 0) return;
  
  setLoading(true);
  try {
    // Вызывает API функцию
    const response = await searchProducts(query, currentPage);
    setProducts(response.products);
    setTotal(response.count);
  } catch (error) {
    console.error('API error:', error);
  } finally {
    setLoading(false);
  }
};
```

## 📊 Данные, полученные от API

### Основная информация

| Поле | Описание | Пример |
|------|---------|--------|
| `product_name` | Название продукта | "Молоко коровье 3.2%" |
| `brands` | Производитель | "Простоквашино" |
| `categories` | Категория продукта | "Молочные продукты" |
| `countries` | Страна происхождения | "Russia" |
| `code` | Штрих-код | "4607033610130" |

### Пищевая ценность (на 100г)

| Поле | Единица | Формула расчета на N грамм |
|------|------|-----------------------------|
| `energy_kcal_100g` | ккал | (value / 100) * N |
| `proteins_100g` | грамм | (value / 100) * N |
| `fat_100g` | грамм | (value / 100) * N |
| `carbohydrates_100g` | грамм | (value / 100) * N |
| `fiber_100g` | грамм | (value / 100) * N |
| `sugars_100g` | грамм | (value / 100) * N |
| `salt_100g` | грамм | (value / 100) * N |

### Качество питания

| Поле | Описание | Значения |
|------|---------|----------|
| `nutriscore_grade` | Буквенная оценка | A, B, C, D, E |
| `nutriscore_score` | Численная оценка | 0-100 |
| `allergens` | Аллергены | "молоко, яйца" |
| `ingredients_text` | Список ингредиентов | "молоко, соль..." |

### Изображения

| Поле | Описание |
|------|---------|
| `image_front_url` | Фото передней части упаковки |
| `image_ingredients_url` | Фото со списком ингредиентов |
| `image_nutrition_url` | Фото таблицы питательной ценности |

## 🧮 Обработка данных

### Файл: `src/utils/nutritionUtils.ts`

**1. Пересчет на размер порции:**
```typescript
function calculateNutrients(product: Product, servingSize: number) {
  // Входные данные: макросы на 100г
  // Выходные данные: макросы на servingSize грамм
  
  return {
    calories: (product.energy_kcal_100g / 100) * servingSize,
    proteins: (product.proteins_100g / 100) * servingSize,
    fats: (product.fat_100g / 100) * servingSize,
    carbs: (product.carbohydrates_100g / 100) * servingSize
  };
}
```

**2. Оценка качества (0-100):**
```typescript
function calculateQualityScore(product: Product): number {
  // Преобразует Nutriscore (A-E) в численную оценку
  // A → 100, B → 75, C → 50, D → 25, E → 0
}
```

**3. Проверка аллергенов:**
```typescript
function checkAllergenMatch(
  product: Product, 
  userAllergies: string[]
): boolean {
  // Проверяет есть ли аллергены пользователя в продукте
  // Возвращает true если найдены совпадения
}
```

## 💾 Сохранение данных

### Файл: `src/services/databaseService.ts`

После получения от API, данные сохраняются локально в SQLite:

```typescript
async function saveProduct(product: Product, servingSize: number) {
  // 1. Берет данные с API
  // 2. Сохраняет в SQLite таблицу saved_products
  // 3. Обновляет дневную статистику в daily_stats
  
  // Таблица saved_products:
  // - product_name, brands, image_url
  // - energy_kcal_100g, proteins_100g, fat_100g, carbohydrates_100g
  // - servingSize, date_added
}
```

## ⚡ Производительность

### Оптимизация запросов

**1. Кэширование результатов:**
- Поиск кэшируется на 5 минут
- Исключает дублирующие запросы

**2. Пагинация:**
- Загружается по 20 продуктов за раз
- Позволяет прокручивать результаты

**3. Фильтрация полей:**
- Запрашиваются только нужные поля
- Уменьшает размер ответа

## 🔒 Безопасность и приватность

✅ **Нет аутентификации** - API открыт для всех  
✅ **Нет отслеживания** - OpenFoodFacts не отслеживает пользователей  
✅ **Локальное хранилище** - данные сохраняются только на устройстве  
✅ **HTTPS** - все запросы зашифрованы  

## 📚 Документация

- OpenFoodFacts API: https://wiki.openfoodfacts.org/API/Write/Products
- Все поля продукта: https://world.openfoodfacts.org/data/
- JSON Schema: https://world.openfoodfacts.org/files/exports/

## 🚨 Возможные ошибки и обработка

### 404 - Продукт не найден
```typescript
// Обработка: показать сообщение пользователю
"Продукт не найден в базе данных"
```

### 429 - Too Many Requests
```typescript
// Обработка: добавить задержку между запросами
// OpenFoodFacts: макс 1 запрос в секунду
```

### Нет интернета
```typescript
// Обработка: использовать локальные данные из SQLite
// Приложение работает в offline режиме
```

## 📞 Поддержка

- GitHub: https://github.com/openfoodfacts/openfoodfacts-server
- Wiki: https://wiki.openfoodfacts.org/
- Форум: https://forum.openfoodfacts.org/

---

**API интеграция сделана в соответствии с лучшими практиками и документацией OpenFoodFacts**
