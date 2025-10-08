#!/bin/bash

echo "Stopping Protractor to Playwright Converter..."
echo

echo "Checking for running Node processes..."
if pgrep -f "node.*index.js" > /dev/null; then
    echo "Found Node processes. Killing them..."
    pkill -f "node.*index.js"
    echo "Node processes killed."
else
    echo "No Node processes found."
fi

echo
echo "Checking for any remaining processes on ports 3001 and 5173..."
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:5173 | xargs kill -9 2>/dev/null

echo
echo "Cleaning up temporary files..."
if [ -d "server/uploads" ]; then
    echo "Cleaning uploads directory..."
    rm -rf server/uploads/*
fi

if [ -d "server/outputs" ]; then
    echo "Cleaning outputs directory..."
    rm -rf server/outputs/*
fi

echo
echo "✅ Project stopped and cleaned up successfully!"
echo "All Node processes killed."
echo "Temporary files cleaned."
echo
