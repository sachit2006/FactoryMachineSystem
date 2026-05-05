@echo off
echo ========================================
echo Factory Maintenance System - Setup
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Installing Tailwind CSS...
call npm install -D tailwindcss postcss autoprefixer
if %errorlevel% neq 0 (
    echo ERROR: Tailwind installation failed
    pause
    exit /b 1
)
echo Tailwind CSS installed successfully!
echo.

echo [4/4] Seeding Database...
cd ..\backend
call npm run seed
if %errorlevel% neq 0 (
    echo ERROR: Database seeding failed. Make sure MongoDB is running!
    pause
    exit /b 1
)
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Backend: cd backend ^&^& npm run dev
echo 2. Frontend: cd frontend ^&^& npm start
echo.
echo Login credentials:
echo Admin: admin@factory.com / admin123
echo Technician: john@factory.com / tech123
echo.
pause
