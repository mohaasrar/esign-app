#!/bin/bash

echo "🚀 Starting E-Signature App Locally"
echo "===================================="

# Check if database is running
if ! docker ps | grep -q esign_db; then
    echo "📦 Starting PostgreSQL database..."
    docker compose up db -d
    sleep 5
fi

echo "✅ Database is running"

# Function to start backend
start_backend() {
    echo "🔧 Starting NestJS backend..."
    cd backend
    npm run start:dev &
    BACKEND_PID=$!
    echo "Backend PID: $BACKEND_PID"
    cd ..
}

# Function to start frontend
start_frontend() {
    echo "🎨 Starting Next.js frontend..."
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    echo "Frontend PID: $FRONTEND_PID"
    cd ..
}

# Start services
start_backend
sleep 3
start_frontend

echo ""
echo "🎉 Services starting up..."
echo "   • Backend: http://localhost:3001"
echo "   • Frontend: http://localhost:3000"
echo "   • Database: localhost:5432"
echo ""
echo "📋 To stop services:"
echo "   • Press Ctrl+C to stop this script"
echo "   • Or kill processes: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "⏳ Waiting for services to be ready..."

# Wait for services to start
sleep 10

# Test services
echo "🔍 Testing services..."

if curl -s http://localhost:3001/signature > /dev/null; then
    echo "✅ Backend is responding"
else
    echo "❌ Backend is not responding"
fi

# Check which port the frontend is using
FRONTEND_PORT=""
if curl -s http://localhost:3000 > /dev/null; then
    FRONTEND_PORT="3000"
    echo "✅ Frontend is responding on port 3000"
elif curl -s http://localhost:3002 > /dev/null; then
    FRONTEND_PORT="3002"
    echo "✅ Frontend is responding on port 3002"
else
    echo "❌ Frontend is not responding on ports 3000 or 3002"
fi

echo ""
if [ ! -z "$FRONTEND_PORT" ]; then
    echo "🎯 Ready! Visit http://localhost:$FRONTEND_PORT to start signing contracts"
else
    echo "🎯 Ready! Visit http://localhost:3000 or http://localhost:3002 to start signing contracts"
fi

# Keep script running
wait
