@echo off
echo Starting Protractor to Playwright Converter...
echo.

echo Checking for existing Node processes...
tasklist /FI "IMAGENAME eq node.exe" 2>NUL | find /I /N "node.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Found existing Node processes. Killing them...
    taskkill /f /im node.exe >NUL 2>&1
    timeout /t 2 >NUL
)

echo.
echo Starting Backend Server...
start "Backend Server" /min cmd /c "cd /d C:\Users\VijayMandavilli\ScriptConverter\server && node index.js"

echo Waiting for backend to start...
timeout /t 3 >NUL

echo.
echo Starting Frontend Server...
start "Frontend Server" /min cmd /c "cd /d C:\Users\VijayMandavilli\ScriptConverter\client && npm run dev"

echo Waiting for frontend to start...
timeout /t 5 >NUL

echo.
echo Opening application in browser...
start http://localhost:5173

echo.
echo ✅ Application started successfully!
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo Press any key to exit...
pause >NUL

