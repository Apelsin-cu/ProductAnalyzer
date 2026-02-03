# 📱 Product Analyzer - УСТАНОВКА НА ТЕЛЕФОН

## 🎯 Выберите способ:

### ⭐ **СПОСОБ 1: ОБЛАКО EXPO (Самый простой - 5 минут)**

**Не требует Android SDK!**

```powershell
cd e:\desktop2\mob\ProductAnalyzer

# Логинитесь (или создайте аккаунт на https://expo.dev)
npx eas login

# Собирайте APK на облаке
npx eas build --platform android

# После завершения будет ссылка - откройте на телефоне и скачайте APK
```

**Затем на телефоне:**
1. Откройте файловый менеджер → Downloads
2. Нажмите на `product-analyzer-xxx.apk`
3. Нажмите "Установить"
4. ✅ Готово!

---

### 💻 **СПОСОБ 2: ЧЕРЕЗ USB (Нужен Android SDK)**

**Требует одноразовой установки Android Studio**

```powershell
cd e:\desktop2\mob\ProductAnalyzer

# Если Android SDK не установлен:
# 1. Скачайте Android Studio: https://developer.android.com/studio
# 2. Установите и перезагрузитесь

# На телефоне:
# 1. Параметры → О телефоне → 7 раз "Номер сборки"
# 2. Параметры разработчика → "Отладка по USB" = ВКЛ
# 3. Подключите USB кабель

# Установите приложение:
npm run android
```

**Приложение установится в реальном времени!**

---

## 🚀 РЕКОМЕНДАЦИЯ:

**Используйте СПОСОБ 1** (облако) - это в 10 раз проще!

```powershell
# Буквально эти 3 команды:
cd e:\desktop2\mob\ProductAnalyzer
npx eas login
npx eas build --platform android
```

И всё! Через 5-15 минут получите APK для установки на телефон.

---

## 📋 ДАЛЬШЕ:

- Полная инструкция: **USB_INSTALL.md**
- Простая инструкция: **EASY_INSTALL.md**
- Документация: **README_RU.md**

---

**Начните с Способа 1! 🚀**
