#!/bin/bash

echo "Starting Protractor to Playwright Converter..."
echo

echo "Checking for existing Node processes..."
if pgrep -f "node.*index.js" > /dev/null; then
    echo "Found existing Node processes. Killing them..."
    pkill -f "node.*index.js"
    sleep 2
fi

echo
echo "Starting Backend Server..."
cd server
node index.js &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 3

echo
echo "Starting Frontend Server..."
cd ../client
npm run dev &
FRONTEND_PID=$!

echo "Waiting for frontend to start..."
sleep 5

echo
echo "Opening application in browser..."
if command -v xdg-open > /dev/null; then
    xdg-open http://localhost:5173
elif command -v open > /dev/null; then
    open http://localhost:5173
fi

echo
echo "✅ Application started successfully!"
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:5173"
echo
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT

# Wait for user to stop
wait

