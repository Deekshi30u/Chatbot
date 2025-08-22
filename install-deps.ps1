Write-Host "📦 Installing new dependencies for Chatbot Application..." -ForegroundColor Green

Write-Host ""
Write-Host "🔧 Installing GraphQL and authentication packages..." -ForegroundColor Yellow
npm install @apollo/client graphql graphql-ws subscriptions-transport-ws nhost-js-sdk uuid

Write-Host ""
Write-Host "🔧 Installing development dependencies..." -ForegroundColor Yellow
npm install --save-dev @types/uuid

Write-Host ""
Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Next steps:" -ForegroundColor Cyan
Write-Host "    1. Run setup-backend.bat to start backend services" -ForegroundColor White
Write-Host "    2. Update .env with your configuration" -ForegroundColor White
Write-Host "    3. Run npm run dev to start the frontend" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to continue..."
