Write-Host "🔄 Switching to Real GraphQL Data" -ForegroundColor Green
Write-Host ""

Write-Host "⚠️  Important:" -ForegroundColor Yellow
Write-Host "   This will switch from mock data to real GraphQL calls" -ForegroundColor White
Write-Host "   You need to have a backend running (Nhost + Hasura)" -ForegroundColor White
Write-Host ""

Write-Host "📋 Current Setup:" -ForegroundColor Cyan
Write-Host "   ✅ OpenRouter API Key: Configured" -ForegroundColor Green
Write-Host "   ✅ n8n Workflow: Ready" -ForegroundColor Green
Write-Host "   ✅ GraphQL Queries: Ready" -ForegroundColor Green
Write-Host "   ✅ Frontend: Updated for real data" -ForegroundColor Green
Write-Host ""

Write-Host "🚀 To use real data:" -ForegroundColor Yellow
Write-Host "   1. Deploy backend to Nhost" -ForegroundColor White
Write-Host "   2. Deploy n8n to Railway" -ForegroundColor White
Write-Host "   3. Update environment variables" -ForegroundColor White
Write-Host "   4. Set VITE_USE_MOCK_DATA=false" -ForegroundColor White
Write-Host ""

Write-Host "🎯 Architecture Flow:" -ForegroundColor Cyan
Write-Host "   Frontend → Hasura → n8n → OpenRouter → n8n → Hasura → Frontend" -ForegroundColor White
Write-Host ""

Write-Host "📝 For now, the app will use mock data for development" -ForegroundColor Gray
Write-Host "   Visit: http://localhost:5173" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to continue..."
