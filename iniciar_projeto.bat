@echo off
echo ===================================================
echo   INICIANDO O PROJETO MARIE & JUNIOR ARQUITETURA
echo ===================================================
echo.
echo 1. Instalando dependencias (isso pode demorar na primeira vez)...
call npm install
echo.
echo 2. Iniciando o servidor de desenvolvimento...
echo A página deve abrir automaticamente em http://localhost:3000
echo.
start http://localhost:3000
call npm run dev
echo.
pause
