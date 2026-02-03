@echo off
REM Product Analyzer - Автоматическая установка на Android телефон

echo.
echo ====================================
echo Product Analyzer - Установка на USB
echo ====================================
echo.

REM Проверяем наличие Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js не установлен!
    echo Скачайте с https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js установлен: 
node --version

REM Проверяем ADB
adb --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [WARNING] Android SDK не установлен
    echo.
    echo Выберите способ установки:
    echo 1. Установить Android Studio (полная установка)
    echo 2. Только Command Line Tools (минимум)
    echo 3. Пропустить (использовать облако)
    echo.
    set /p choice="Введите номер (1-3): "
    
    if "%choice%"=="1" (
        echo.
        echo Откройте https://developer.android.com/studio
        echo Скачайте и установите Android Studio
        echo После установки перезагрузитесь
        pause
        exit /b 0
    )
    if "%choice%"=="2" (
        echo.
        echo Откройте https://developer.android.com/studio#command-tools
        echo Скачайте Command line tools
        echo Распакуйте в C:\Android
        pause
        exit /b 0
    )
)

echo [OK] Android SDK найден

REM Проверяем подключение телефона
echo.
echo Проверяю подключение телефона...
adb devices
echo.
echo Если телефон не в списке:
echo 1. Подключите USB кабель
echo 2. На телефоне включите "Отладка по USB"
echo 3. Разрешите отладку в диалоге на телефоне
echo.
pause

REM Переходим в папку проекта
cd /d "e:\desktop2\mob\ProductAnalyzer"

REM Устанавливаем зависимости
echo.
echo Установка зависимостей...
call npm install

REM Запускаем на Android
echo.
echo Установка приложения на телефон...
call npm run android

echo.
echo Готово!
pause
