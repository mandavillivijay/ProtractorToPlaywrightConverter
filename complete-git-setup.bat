@echo off
echo ========================================
echo Git Setup for Protractor to Playwright Converter
echo ========================================
echo.

echo Checking if Git is installed...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Git is not installed!
    echo.
    echo Please install Git first:
    echo 1. Go to https://git-scm.com/download/win
    echo 2. Download and install Git
    echo 3. Restart this script after installation
    echo.
    pause
    exit /b 1
)

echo ✅ Git is installed!
echo.

echo Initializing Git repository...
git init

echo.
echo Adding all files to Git...
git add .

echo.
echo Creating initial commit...
git commit -m "Initial commit: Protractor to Playwright Converter

- Full-stack web application for converting Protractor tests to Playwright
- React frontend with Vite and Tailwind CSS
- Node.js/Express backend with Socket.io
- Real-time conversion progress tracking
- Drag and drop file upload interface
- Side-by-side code comparison
- Download converted projects as ZIP files"

echo.
echo ✅ Git repository initialized successfully!
echo.
echo Next steps:
echo 1. Create a repository on GitHub/GitLab
echo 2. Copy the repository URL
echo 3. Run: git remote add origin YOUR_REPO_URL
echo 4. Run: git push -u origin main
echo.
echo Repository is ready! 🎉
pause
