@echo off
echo ========================================
echo Learn French AI - Starting App
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Check if assets exist, create them if not
if not exist "assets\icon.png" (
    echo Creating missing assets...
    powershell -ExecutionPolicy Bypass -File create-assets.ps1
    echo.
)

REM Clear Expo cache and start
echo Starting Expo development server...
echo.
echo After server starts, you can:
echo - Press 'w' to open in web browser
echo - Press 'a' to open in Android emulator
echo - Scan QR code with Expo Go on your iPhone
echo.
echo ========================================
echo.

npx expo start --clear

pause


