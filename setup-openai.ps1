Write-Host "🤖 Setting up OpenAI Integration for Chatbot" -ForegroundColor Green
Write-Host ""

Write-Host "📋 Prerequisites:" -ForegroundColor Cyan
Write-Host "   1. OpenAI API key (get from https://platform.openai.com/api-keys)" -ForegroundColor White
Write-Host "   2. Active OpenAI account with credits" -ForegroundColor White
Write-Host ""

Write-Host "🔧 Configuration Steps:" -ForegroundColor Yellow

# Check if .env exists
if (Test-Path ".env") {
    Write-Host "✅ .env file found" -ForegroundColor Green
} else {
    if (Test-Path "env.development") {
        Copy-Item "env.development" ".env"
        Write-Host "✅ Created .env from template" -ForegroundColor Green
    } else {
        Write-Host "❌ No environment template found" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "🔑 Please enter your OpenAI API key:" -ForegroundColor Yellow
Write-Host "   (You can get one from https://platform.openai.com/api-keys)" -ForegroundColor Gray
$apiKey = Read-Host "OpenAI API Key"

if ($apiKey -and $apiKey -ne "your-openai-api-key-here") {
    # Update .env file with the API key
    $envContent = Get-Content ".env" -Raw
    $envContent = $envContent -replace "VITE_OPENAI_API_KEY=.*", "VITE_OPENAI_API_KEY=$apiKey"
    $envContent = $envContent -replace "VITE_USE_MOCK_DATA=.*", "VITE_USE_MOCK_DATA=false"
    Set-Content ".env" $envContent
    
    Write-Host "✅ OpenAI API key configured successfully!" -ForegroundColor Green
} else {
    Write-Host "⚠️  No valid API key provided. Using mock responses." -ForegroundColor Yellow
    $envContent = Get-Content ".env" -Raw
    $envContent = $envContent -replace "VITE_USE_MOCK_DATA=.*", "VITE_USE_MOCK_DATA=true"
    Set-Content ".env" $envContent
}

Write-Host ""
Write-Host "🎯 Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Start the frontend: npm run dev" -ForegroundColor White
Write-Host "   2. Test the chatbot with real AI responses" -ForegroundColor White
Write-Host "   3. Monitor your OpenAI usage at https://platform.openai.com/usage" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Frontend will run on: http://localhost:5173" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to start the frontend..."
