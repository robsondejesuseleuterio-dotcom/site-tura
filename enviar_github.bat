@echo off
echo ===================================================
echo   ENVIANDO PARA O GITHUB...
echo ===================================================
echo.
echo 1. Removendo configuracoes antigas (se houver)...
git remote remove origin
echo.
echo 2. Conectando com seu repositorio...
git remote add origin https://github.com/robsondejesuseleuterio-dotcom/site-tura.git
echo.
echo 3. Definindo branch principal...
git branch -M main
echo.
echo 4. ENVIANDO ARQUIVOS (Isso pode demorar um pouquinho)...
echo.
echo    ATENCAO: Se abrir uma janela pedindo login/senha,
echo    faca o login com sua conta do GitHub.
echo.
git push -u origin main
echo.
echo ===================================================
echo   SUCESSO! AGORA VOLTE NA VERCEL.
echo ===================================================
echo.
pause
