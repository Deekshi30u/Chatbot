@echo off
echo 🚀 Setting up Chatbot Backend Infrastructure...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker and try again.
    pause
    exit /b 1
)

REM Create necessary directories
echo 📁 Creating directories...
if not exist "hasura\metadata\databases\default\tables" mkdir "hasura\metadata\databases\default\tables"
if not exist "hasura\migrations\default\1710000000000_create_tables" mkdir "hasura\migrations\default\1710000000000_create_tables"
if not exist "hasura\seeds" mkdir "hasura\seeds"

REM Set up environment variables
echo 🔧 Setting up environment variables...
if not exist ".env" (
    copy "env.example" ".env"
    echo ✅ Created .env file from template
    echo ⚠️  Please update .env with your actual API keys and configuration
) else (
    echo ✅ .env file already exists
)

REM Start the backend services
echo 🐳 Starting backend services with Docker Compose...
docker-compose up -d

REM Wait for services to be ready
echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak >nul

echo ✅ Backend setup complete!
echo.
echo 🌐 Services running on:
echo    - Hasura Console: http://localhost:8080
echo    - n8n: http://localhost:5678 (admin/admin123)
echo    - PostgreSQL: localhost:5432
echo    - Nhost Auth: http://localhost:3001
echo.
echo 📝 Next steps:
echo    1. Update .env with your OpenRouter API key
echo    2. Import the n8n workflow from n8n-workflow.json
echo    3. Test the chatbot functionality
echo    4. Deploy to production when ready
echo.
echo ⚠️  Note: You may need to manually apply Hasura metadata and migrations
echo    using the Hasura CLI or console at http://localhost:8080
pause
