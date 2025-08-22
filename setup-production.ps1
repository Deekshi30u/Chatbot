Write-Host "🚀 Setting up Chatbot Application for Production" -ForegroundColor Green
Write-Host "Following internship assessment requirements" -ForegroundColor Yellow
Write-Host ""

Write-Host "📋 Architecture Requirements:" -ForegroundColor Cyan
Write-Host "   ✅ Email Auth with Nhost" -ForegroundColor Green
Write-Host "   ✅ Hasura GraphQL + RLS" -ForegroundColor Green
Write-Host "   ✅ n8n Workflow + OpenRouter" -ForegroundColor Green
Write-Host "   ✅ GraphQL-only frontend" -ForegroundColor Green
Write-Host "   ✅ No direct API calls from frontend" -ForegroundColor Green
Write-Host ""

Write-Host "🔧 Setting up environment..." -ForegroundColor Yellow

# Create .env file if it doesn't exist
if (-not (Test-Path ".env")) {
    if (Test-Path "env.example") {
        Copy-Item "env.example" ".env"
        Write-Host "✅ Created .env from template" -ForegroundColor Green
    } else {
        Write-Host "❌ No environment template found" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ .env file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "🌐 Production Deployment Steps:" -ForegroundColor Cyan
Write-Host "   1. Deploy to Nhost Cloud (Backend)" -ForegroundColor White
Write-Host "   2. Deploy n8n to Railway/Cloud" -ForegroundColor White
Write-Host "   3. Configure OpenRouter API" -ForegroundColor White
Write-Host "   4. Deploy frontend to Netlify" -ForegroundColor White
Write-Host ""

Write-Host "🎯 Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Get OpenRouter API key from https://openrouter.ai" -ForegroundColor White
Write-Host "   2. Create Nhost project at https://nhost.io" -ForegroundColor White
Write-Host "   3. Deploy n8n workflow to Railway" -ForegroundColor White
Write-Host "   4. Deploy frontend to Netlify" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to continue..."
