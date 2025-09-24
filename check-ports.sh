#!/bin/bash

echo "🔍 Checking Port Usage"
echo "====================="

echo "Port 3000:"
lsof -i :3000 | head -2

echo ""
echo "Port 3001:"
lsof -i :3001 | head -2

echo ""
echo "Port 3002:"
lsof -i :3002 | head -2

echo ""
echo "Port 5432 (Database):"
lsof -i :5432 | head -2

echo ""
echo "🎯 Current Application URLs:"
echo "Frontend: http://localhost:3000 (or 3002 if 3000 is busy)"
echo "Backend:  http://localhost:3001"
echo "Database: localhost:5432"

echo ""
echo "📋 To kill processes on specific ports:"
echo "kill -9 \$(lsof -ti :3000)  # Kill port 3000"
echo "kill -9 \$(lsof -ti :3001)  # Kill port 3001"
echo "kill -9 \$(lsof -ti :3002)  # Kill port 3002"
