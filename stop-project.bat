@echo off
echo Stopping Protractor to Playwright Converter...
echo.

echo Checking for running Node processes...
tasklist /FI "IMAGENAME eq node.exe" 2>NUL | find /I /N "node.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Found Node processes. Killing them...
    taskkill /f /im node.exe
    echo Node processes killed.
) else (
    echo No Node processes found.
)

echo.
echo Checking for any remaining processes on ports 3001 and 5173...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3001"') do (
    echo Killing process on port 3001: %%a
    taskkill /f /pid %%a 2>NUL
)

for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5173"') do (
    echo Killing process on port 5173: %%a
    taskkill /f /pid %%a 2>NUL
)

echo.
echo Cleaning up temporary files...
if exist "server\uploads\*" (
    echo Cleaning uploads directory...
    del /q /s "server\uploads\*" 2>NUL
)

if exist "server\outputs\*" (
    echo Cleaning outputs directory...
    del /q /s "server\outputs\*" 2>NUL
)

echo.
echo ✅ Project stopped and cleaned up successfully!
echo All Node processes killed.
echo Temporary files cleaned.
echo.
pause
