# Product Analyzer - Установка на Android через USB
# Запустите этот файл через PowerShell

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Product Analyzer - Установка" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Проверка Node.js
Write-Host "Проверка Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "[OK] Node.js установлен: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Node.js не установлен!" -ForegroundColor Red
    Write-Host "Скачайте с https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Установка Android SDK если нужно
Write-Host ""
Write-Host "Проверка Android SDK..." -ForegroundColor Yellow

$androidPath = "C:\Users\Elizaveta\AppData\Local\Android\Sdk"
if (-not (Test-Path $androidPath)) {
    Write-Host "[WARNING] Android SDK не найден!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Хотите установить Android SDK?" -ForegroundColor Cyan
    Write-Host "1. Да (установить Android Studio)"
    Write-Host "2. Нет (использовать облако Expo)"
    $choice = Read-Host "Выбор (1 или 2)"
    
    if ($choice -eq "1") {
        Write-Host ""
        Write-Host "Откройте браузер и перейдите сюда:" -ForegroundColor Green
        Write-Host "https://developer.android.com/studio" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "1. Скачайте Android Studio"
        Write-Host "2. Установите его"
        Write-Host "3. При установке выберите стандартные компоненты"
        Write-Host "4. После установки перезагрузитесь"
        Write-Host "5. Запустите этот скрипт снова"
        pause
        exit 0
    }
} else {
    Write-Host "[OK] Android SDK найден: $androidPath" -ForegroundColor Green
}

# Проверка ADB
Write-Host ""
Write-Host "Проверка ADB..." -ForegroundColor Yellow
try {
    $adbVersion = adb --version
    Write-Host "[OK] ADB готов" -ForegroundColor Green
} catch {
    Write-Host "[WARNING] ADB не найден в PATH" -ForegroundColor Yellow
    Write-Host "Установка переменных окружения..." -ForegroundColor Yellow
    
    [System.Environment]::SetEnvironmentVariable("ANDROID_HOME", $androidPath, "User")
    [System.Environment]::SetEnvironmentVariable("PATH", "$env:PATH;$androidPath\platform-tools", "User")
    
    Write-Host "[OK] Переменные установлены" -ForegroundColor Green
    Write-Host "Перезагрузитесь или откройте новый PowerShell" -ForegroundColor Yellow
    pause
    exit 0
}

# Проверка подключения телефона
Write-Host ""
Write-Host "Проверка подключения телефона..." -ForegroundColor Yellow
$devices = adb devices

if ($devices -match ".*device$" -and $devices -notmatch "List of attached devices") {
    Write-Host "[OK] Телефон подключен!" -ForegroundColor Green
} else {
    Write-Host "[WARNING] Телефон не найден!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Подключите телефон через USB и выполните:" -ForegroundColor Cyan
    Write-Host "1. На телефоне: Параметры → О телефоне"
    Write-Host "2. Нажмите 7 раз на 'Номер сборки'"
    Write-Host "3. На телефоне: Параметры разработчика → 'Отладка по USB' ВКЛ"
    Write-Host "4. Разрешите отладку в диалоге на телефоне"
    Write-Host ""
    Write-Host "Нажмите ENTER когда подключите телефон..."
    Read-Host
}

# Установка зависимостей
Write-Host ""
Write-Host "Установка зависимостей..." -ForegroundColor Yellow
Set-Location "e:\desktop2\mob\ProductAnalyzer"
npm install

# Установка на телефон
Write-Host ""
Write-Host "Установка приложения на телефон..." -ForegroundColor Yellow
Write-Host "(Это может занять 2-5 минут)" -ForegroundColor Gray
Write-Host ""

npm run android

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "✅ Готово!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "Приложение установлено на ваш телефон!" -ForegroundColor Green
Write-Host "Откройте 'Product Analyzer' и начните использовать!" -ForegroundColor Green
pause
