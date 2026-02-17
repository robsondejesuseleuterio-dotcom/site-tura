@echo off
echo ===================================================
echo   DIAGNOSTICO DE ERRO GIT
echo ===================================================
echo.
echo Salvando informacoes no arquivo 'log_erro_git.txt'...
echo.
echo --- VERSAO DO GIT --- > log_erro_git.txt
git --version >> log_erro_git.txt 2>&1
echo. >> log_erro_git.txt
echo --- STATUS --- >> log_erro_git.txt
git status >> log_erro_git.txt 2>&1
echo. >> log_erro_git.txt
echo --- REMOTE --- >> log_erro_git.txt
git remote -v >> log_erro_git.txt 2>&1
echo. >> log_erro_git.txt
echo --- TENTATIVA DE PUSH --- >> log_erro_git.txt
git push -u origin main >> log_erro_git.txt 2>&1
echo.
echo ===================================================
echo   PRONTO!
echo ===================================================
echo.
echo Por favor, avise a IA que voce rodou este arquivo.
echo Ela vai ler o arquivo 'log_erro_git.txt' para saber o que houve.
echo.
pause
