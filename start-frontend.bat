@echo off
echo ========================================
echo Factory Maintenance System - Frontend
echo ========================================
echo.

echo Starting Frontend Server...
cd frontend
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo Frontend Starting...
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo.
echo Demo Credentials:
echo Admin: admin@factory.com / admin123
echo Technician: john@factory.com / tech123
echo.
echo Note: Backend is not included in this version.
echo Focus on UI/UX design and component structure.
echo.
pause
