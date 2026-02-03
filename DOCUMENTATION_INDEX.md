# 📑 Содержание документации

> Навигация по всем документам проекта

## 🚀 Начните отсюда

### Для новичков
1. **[README.md](README.md)** ⭐ **ГЛАВНАЯ** - полное описание приложения
   - Что это, зачем нужно, как работает
   - Скриншоты и примеры

2. **[QUICKSTART.md](QUICKSTART.md)** - за 5 минут до запуска
   - Установка и запуск
   - Первые шаги в приложении

### Для разработчиков
3. **[ARCHITECTURE.md](ARCHITECTURE.md)** - внутреннее устройство
   - Диаграммы компонентов
   - Data flow
   - Структура БД

4. **[API_INTEGRATION.md](API_INTEGRATION.md)** - как работает API
   - OpenFoodFacts endpoints
   - Примеры запросов и ответов
   - Обработка данных

### Для деплоя
5. **[DEPLOY.md](DEPLOY.md)** - развертывание и сборка
   - На GitHub
   - APK для Android
   - Docker (опционально)

## 📚 Структура документации

```
ProductAnalyzer/
├── README.md                    ← Главный файл (начните отсюда!)
├── QUICKSTART.md                ← Быстрый старт за 5 минут
├── ARCHITECTURE.md              ← Архитектура приложения
├── API_INTEGRATION.md           ← Работа с OpenFoodFacts API
├── DEPLOY.md                    ← Развертывание и деплой
├── GITHUB_UPLOAD.md             ← Загрузка на GitHub
├── DOCUMENTATION_INDEX.md       ← Этот файл
│
├── src/
│   ├── App.tsx                  ← Главный компонент
│   ├── screens/
│   │   ├── SearchScreen.tsx     ← Поиск продуктов
│   │   └── DailyStatsScreen.tsx ← Статистика рациона
│   ├── components/
│   │   ├── ProductCard.tsx      ← Карточка продукта
│   │   └── ProductDetails.tsx   ← Модальное окно
│   ├── api/
│   │   └── openFoodFactsAPI.ts  ← REST клиент
│   ├── services/
│   │   └── databaseService.ts   ← SQLite сервис
│   ├── types/
│   │   └── Product.ts           ← TypeScript интерфейсы
│   └── utils/
│       └── nutritionUtils.ts    ← Расчеты и обработка
│
├── app.json                     ← Expo конфигурация
├── tsconfig.json                ← TypeScript конфигурация
├── package.json                 ← NPM зависимости
└── eas.json                     ← EAS Build конфигурация
```

## 🎯 Быстрая навигация по вопросам

### "Как запустить приложение?"
→ **[QUICKSTART.md](QUICKSTART.md)**

### "Что это приложение делает?"
→ **[README.md](README.md)** (раздел Описание)

### "Как работает API?"
→ **[API_INTEGRATION.md](API_INTEGRATION.md)**

### "Как устроен код?"
→ **[ARCHITECTURE.md](ARCHITECTURE.md)**

### "Как собрать APK?"
→ **[DEPLOY.md](DEPLOY.md)** (раздел Вариант Б)

### "Как загрузить на GitHub?"
→ **[DEPLOY.md](DEPLOY.md)** (раздел 1) или **[GITHUB_UPLOAD.md](GITHUB_UPLOAD.md)**

### "Как использовать Expo Go?"
→ **[QUICKSTART.md](QUICKSTART.md)** (способ А)

### "Как модифицировать код?"
→ **[ARCHITECTURE.md](ARCHITECTURE.md)** (компоненты) + исходный код в `src/`

## 📊 Статистика проекта

```
├─ React Native приложение
├─ TypeScript для типизации
├─ 2000+ строк исходного кода
├─ Material Design 3 UI
├─ OpenFoodFacts API интеграция
├─ SQLite локальная база
├─ 935+ NPM пакетов
└─ Полная документация
```

## 🔧 Технологический стек

| Слой | Технология |
|------|-----------|
| **UI Framework** | React Native 0.81.5 |
| **Platform** | Expo 54 |
| **Language** | TypeScript 5.9 |
| **Navigation** | React Navigation 7 |
| **UI Components** | React Native Paper |
| **HTTP Client** | Axios 1.13 |
| **Database** | SQLite (expo-sqlite) |
| **API** | OpenFoodFacts v2 |
| **Build** | EAS CLI |

## 📋 Чек-лист разработчика

Если вы:

- [ ] **Впервые открываете проект**
  - Прочитайте README.md
  - Запустите приложение через QUICKSTART.md
  - Поэкспериментируйте с поиском

- [ ] **Хотите изменить код**
  - Изучите ARCHITECTURE.md
  - Откройте нужный компонент в `src/`
  - TypeScript подскажет ошибки

- [ ] **Готовы к деплою**
  - Проверьте DEPLOY.md
  - Создайте репозиторий на GitHub
  - Загрузите код

- [ ] **Готовы к production**
  - Собирите APK через EAS
  - Тестируйте на реальном устройстве
  - Добавьте CI/CD (GitHub Actions)

## 🌐 Внешние ресурсы

### Официальные документации
- 🔗 [React Native](https://reactnative.dev/)
- 🔗 [Expo](https://docs.expo.dev/)
- 🔗 [TypeScript](https://www.typescriptlang.org/docs/)
- 🔗 [OpenFoodFacts API](https://wiki.openfoodfacts.org/API/)

### Инструменты
- 🔗 [VS Code](https://code.visualstudio.com/)
- 🔗 [Expo Go](https://expo.dev/go)
- 🔗 [GitHub](https://github.com/)
- 🔗 [Android Studio](https://developer.android.com/studio)

## 💬 FAQ - Часто задаваемые вопросы

**Q: Нужно ли устанавливать Android SDK?**
A: Нет! Используйте Expo Go или EAS cloud build

**Q: Приложение работает без интернета?**
A: Да! Сохраненные продукты работают offline через SQLite

**Q: Можно ли использовать на iOS?**
A: Да, Expo поддерживает iOS, но нужен Mac для сборки

**Q: Сколько продуктов в базе?**
A: 3+ млн продуктов из OpenFoodFacts

**Q: Это бесплатно?**
A: Да! Код, API, все бесплатно

## 📧 Контакты и поддержка

- 🐛 Нашли баг? Создайте Issue на GitHub
- 💡 Есть идея? Создайте Discussion
- 🙋 Вопросы? Смотрите этот файл и документацию

## 📝 История документации

| Версия | Дата | Изменения |
|--------|------|-----------|
| 1.0 | Feb 2026 | Начальная документация |

## ✅ Контрольный список документации

- ✅ README - описание приложения
- ✅ QUICKSTART - быстрый старт
- ✅ ARCHITECTURE - архитектура
- ✅ API_INTEGRATION - работа с API
- ✅ DEPLOY - развертывание
- ✅ GITHUB_UPLOAD - на GitHub
- ✅ DOCUMENTATION_INDEX - этот файл

---

**Выберите документ выше и начните! 🚀**
