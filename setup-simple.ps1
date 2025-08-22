Write-Host "🚀 Setting up Chatbot Application (Simple Mode)" -ForegroundColor Green
Write-Host "This setup doesn't require Docker and uses cloud services" -ForegroundColor Yellow

Write-Host ""
Write-Host "📁 Checking project structure..." -ForegroundColor Cyan

# Check if necessary files exist
if (Test-Path "package.json") {
    Write-Host "✅ package.json found" -ForegroundColor Green
} else {
    Write-Host "❌ package.json not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🔧 Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "📝 Setting up environment..." -ForegroundColor Yellow

# Copy development environment if .env doesn't exist
if (-not (Test-Path ".env")) {
    if (Test-Path "env.development") {
        Copy-Item "env.development" ".env"
        Write-Host "✅ Created .env from development template" -ForegroundColor Green
    } else {
        Write-Host "⚠️  No environment template found" -ForegroundColor Yellow
    }
} else {
    Write-Host "✅ .env file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "🎯 Development Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Start the frontend: npm run dev" -ForegroundColor White
Write-Host "   2. For full backend, deploy to Nhost Cloud" -ForegroundColor White
Write-Host "   3. For n8n workflows, use Railway or similar" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Frontend will run on: http://localhost:5173" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to start the frontend..."
