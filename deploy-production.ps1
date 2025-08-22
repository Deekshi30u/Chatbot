Write-Host "🚀 Production Deployment Setup" -ForegroundColor Green
Write-Host "Using your OpenRouter API key" -ForegroundColor Yellow
Write-Host ""

Write-Host "✅ OpenRouter API Key Configured:" -ForegroundColor Green
Write-Host "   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" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 Deployment Steps:" -ForegroundColor Cyan

Write-Host "1️⃣ Deploy Backend to Nhost:" -ForegroundColor Yellow
Write-Host "   - Go to https://nhost.io" -ForegroundColor White
Write-Host "   - Create new project" -ForegroundColor White
Write-Host "   - Apply database schema from hasura/ folder" -ForegroundColor White
Write-Host ""

Write-Host "2️⃣ Deploy n8n to Railway:" -ForegroundColor Yellow
Write-Host "   - Go to https://railway.app" -ForegroundColor White
Write-Host "   - Deploy n8n service" -ForegroundColor White
Write-Host "   - Import n8n-workflow.json" -ForegroundColor White
Write-Host "   - Set environment variables:" -ForegroundColor White
Write-Host "     HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql" -ForegroundColor Gray
Write-Host "     HASURA_ADMIN_SECRET=your-admin-secret" -ForegroundColor Gray
Write-Host "     OPENROUTER_API_KEY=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" -ForegroundColor Gray
Write-Host ""

Write-Host "3️⃣ Deploy Frontend to Netlify:" -ForegroundColor Yellow
Write-Host "   - Push code to GitHub" -ForegroundColor White
Write-Host "   - Connect to Netlify" -ForegroundColor White
Write-Host "   - Set environment variables" -ForegroundColor White
Write-Host ""

Write-Host "🎯 Architecture Flow:" -ForegroundColor Cyan
Write-Host "   Frontend → Hasura → n8n → OpenRouter → n8n → Hasura → Frontend" -ForegroundColor White
Write-Host ""

Write-Host "📝 For Submission:" -ForegroundColor Cyan
Write-Host "   Name: [Your Name]" -ForegroundColor White
Write-Host "   Contact: [Your Phone Number]" -ForegroundColor White
Write-Host "   Deployed: https://your-app.netlify.app" -ForegroundColor White
Write-Host ""

Write-Host "🔗 Quick Links:" -ForegroundColor Cyan
Write-Host "   - Nhost: https://nhost.io" -ForegroundColor Blue
Write-Host "   - Railway: https://railway.app" -ForegroundColor Blue
Write-Host "   - Netlify: https://netlify.com" -ForegroundColor Blue
Write-Host "   - OpenRouter: https://openrouter.ai" -ForegroundColor Blue
Write-Host ""

Read-Host "Press Enter to continue..."
