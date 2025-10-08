@echo off
echo Testing API endpoints...
echo.

echo Testing health endpoint...
curl -s http://localhost:3001/api/health
echo.
echo.

echo Testing upload endpoint (should return error without file)...
curl -s -X POST http://localhost:3001/api/upload
echo.
echo.

echo API test completed!
pause

