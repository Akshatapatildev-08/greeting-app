@echo off
echo ========================================
echo   Pushing Greeting App to GitHub
echo ========================================
echo.

echo [1/6] Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed or not in PATH.
    echo Please install Git from https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo [2/6] Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git

echo.
echo [3/6] Adding all files...
git add .

echo.
echo [4/6] Creating commit...
git commit -m "Initial commit: Modern greeting web app with animated celebrations

- Implemented greeting functionality with name input
- Added 3 random animations: confetti, party popper, glowing burst
- Ensured animations don't overlap with proper cleanup
- Created centered, modern UI design
- Added comprehensive test suite with Playwright
- Included manual testing checklist and documentation"

echo.
echo [5/6] Setting main branch...
git branch -M main

echo.
echo [6/6] Pushing to GitHub...
echo.
echo NOTE: You will be prompted for GitHub credentials.
echo       Username: Your GitHub username
echo       Password: Use a Personal Access Token (not your password)
echo       Create token at: https://github.com/settings/tokens
echo.
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   SUCCESS! Code pushed to GitHub
    echo ========================================
    echo.
    echo View your repository at:
    echo https://github.com/Akshatapatildev-08/greeting-app
) else (
    echo.
    echo ========================================
    echo   ERROR: Push failed
    echo ========================================
    echo.
    echo Common issues:
    echo 1. Authentication failed - Use Personal Access Token
    echo 2. Repository not found - Check repository URL
    echo 3. No write access - Verify repository permissions
    echo.
    echo See GITHUB-PUSH-GUIDE.md for detailed help.
)

echo.
pause
