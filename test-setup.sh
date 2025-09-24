#!/bin/bash

echo "🚀 Starting E-Signature App Setup Test"
echo "======================================"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

echo "✅ Docker is running"

# Build and start services
echo "📦 Building and starting services..."
docker compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Check if services are running
echo "🔍 Checking service status..."

# Check frontend
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is running on http://localhost:3000"
else
    echo "❌ Frontend is not responding"
fi

# Check backend
if curl -s http://localhost:3001/signature > /dev/null; then
    echo "✅ Backend is running on http://localhost:3001"
else
    echo "❌ Backend is not responding"
fi

# Check database
if docker compose exec db pg_isready -U esign_user -d esign_db > /dev/null 2>&1; then
    echo "✅ Database is running and ready"
else
    echo "❌ Database is not ready"
fi

echo ""
echo "🎉 Setup complete! You can now:"
echo "   • Visit http://localhost:3000 to access the frontend"
echo "   • Click on 'View Contract #1' to test the signature functionality"
echo "   • Sign the contract and download the generated PDF"
echo ""
echo "📋 To stop the services, run: docker compose down"
echo "📋 To view logs, run: docker compose logs [service-name]"
