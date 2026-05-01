@echo off
title SkincareVN - Install
color 0D

echo.
echo  ======================================
echo    SKINCAREVIETCH - CAI DAT
echo  ======================================
echo.

echo [1/4] Cai dat Backend (Node.js + Express)...
cd backend
call npm install
if errorlevel 1 ( echo [LOI] Backend install that bai! & pause & exit /b 1 )
echo  OK - Backend da cai xong

echo.
echo [2/4] Cai dat Frontend (React + Vite + Tailwind)...
cd ..\frontend
call npm install
if errorlevel 1 ( echo [LOI] Frontend install that bai! & pause & exit /b 1 )
echo  OK - Frontend da cai xong

echo.
echo [3/4] Tao du lieu mau (can XAMPP MySQL dang chay)...
cd ..\backend
call npm run seed
if errorlevel 1 (
  echo [CANH BAO] Seed that bai - kiem tra XAMPP MySQL dang chay!
  echo            Sau do chay lai: cd backend ^&^& npm run seed
) else (
  echo  OK - Da tao 32 san pham mau + admin (admin/admin123)
)

cd ..

echo.
echo  ======================================
echo    CAI DAT HOAN TAT!
echo  ======================================
echo.
echo  Chay: start.bat de khoi dong website
echo.
echo  URL: http://localhost:5173
echo  API: http://localhost:5013/api
echo.
pause
