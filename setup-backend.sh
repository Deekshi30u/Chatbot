#!/bin/bash

echo "🚀 Setting up Chatbot Backend Infrastructure..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p hasura/metadata/databases/default/tables
mkdir -p hasura/migrations/default/1710000000000_create_tables
mkdir -p hasura/seeds

# Set up environment variables
echo "🔧 Setting up environment variables..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
    echo "⚠️  Please update .env with your actual API keys and configuration"
else
    echo "✅ .env file already exists"
fi

# Start the backend services
echo "🐳 Starting backend services with Docker Compose..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Apply Hasura metadata and migrations
echo "🔧 Applying Hasura metadata and migrations..."
cd hasura

# Wait for Hasura to be ready
echo "⏳ Waiting for Hasura to be ready..."
until curl -s http://localhost:8080/healthz > /dev/null; do
    echo "Waiting for Hasura..."
    sleep 5
done

# Apply metadata
echo "📊 Applying Hasura metadata..."
hasura metadata apply --endpoint http://localhost:8080 --admin-secret myadminsecretkey

# Apply migrations
echo "🔄 Applying database migrations..."
hasura migrate apply --endpoint http://localhost:8080 --admin-secret myadminsecretkey

# Apply seeds (if any)
if [ -d "seeds" ] && [ "$(ls -A seeds)" ]; then
    echo "🌱 Applying database seeds..."
    hasura seed apply --endpoint http://localhost:8080 --admin-secret myadminsecretkey
fi

cd ..

echo "✅ Backend setup complete!"
echo ""
echo "🌐 Services running on:"
echo "   - Hasura Console: http://localhost:8080"
echo "   - n8n: http://localhost:5678 (admin/admin123)"
echo "   - PostgreSQL: localhost:5432"
echo "   - Nhost Auth: http://localhost:3001"
echo ""
echo "📝 Next steps:"
echo "   1. Update .env with your OpenRouter API key"
echo "   2. Import the n8n workflow from n8n-workflow.json"
echo "   3. Test the chatbot functionality"
echo "   4. Deploy to production when ready"
