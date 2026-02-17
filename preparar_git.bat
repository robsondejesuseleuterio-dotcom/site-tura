@echo off
echo ===================================================
echo   PREPARANDO REPOSITÓRIO GITHUB
echo ===================================================
echo.
echo 1. Inicializando Git...
git init
echo.
echo 2. Adicionando arquivos (isso ignora node_modules)...
git add .
echo.
echo 3. Criando primeiro commit...
git commit -m "Site Tura Construtora - Versão Inicial"
echo.
echo 4. Renomeando branch para 'main'...
git branch -M main
echo.
echo ===================================================
echo   PRONTO!
echo ===================================================
echo.
echo AGORA SIGA OS PASSOS:
echo 1. Crie um "New Repository" no site do GitHub.
echo 2. Copie o link HTTPS do seu repositorio.
echo 3. Digite abaixo o comando:
echo    git remote add origin SEU_LINK_AQUI
echo 4. Depois digite:
echo    git push -u origin main
echo.
echo (Se der erro dizendo que 'git' nao existe, voce precisa instalar o Git)
echo.
pause
