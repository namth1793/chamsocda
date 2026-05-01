@echo off
title SkincareVN - Start
color 0A

echo.
echo  ======================================
echo    SKINCAREVIETCH - KHOI DONG
echo  ======================================
echo.
echo  Dang khoi dong Backend va Frontend...
echo.

start cmd /k "title SkincareVN BACKEND && color 0D && cd /d %~dp0backend && echo  Backend dang chay... && npm run dev"
timeout /t 2 >nul
start cmd /k "title SkincareVN FRONTEND && color 0B && cd /d %~dp0frontend && echo  Frontend dang chay... && npm run dev"
timeout /t 3 >nul

start http://localhost:5173

echo.
echo  Backend:  http://localhost:5013
echo  Frontend: http://localhost:5173
echo.
echo  Nhan phim bat ky de dong cua so nay...
pause >nul
