Write-Host "🚀 Deploying Your Chatbot Application" -ForegroundColor Green
Write-Host "Following internship assessment requirements" -ForegroundColor Yellow
Write-Host ""

Write-Host "📋 Deployment Checklist:" -ForegroundColor Cyan
Write-Host "   ✅ Frontend: Ready for Netlify" -ForegroundColor Green
Write-Host "   ✅ Backend: Ready for Nhost" -ForegroundColor Green
Write-Host "   ✅ n8n: Ready for Railway" -ForegroundColor Green
Write-Host "   ✅ OpenRouter: API key configured" -ForegroundColor Green
Write-Host ""

Write-Host "🎯 Step-by-Step Deployment:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1️⃣ Deploy Backend to Nhost:" -ForegroundColor Cyan
Write-Host "   - Visit: https://nhost.io" -ForegroundColor White
Write-Host "   - Create new project" -ForegroundColor White
Write-Host "   - Note: subdomain, region, admin secret" -ForegroundColor White
Write-Host ""

Write-Host "2️⃣ Deploy n8n to Railway:" -ForegroundColor Cyan
Write-Host "   - Visit: https://railway.app" -ForegroundColor White
Write-Host "   - Deploy n8n service" -ForegroundColor White
Write-Host "   - Import n8n-workflow.json" -ForegroundColor White
Write-Host "   - Set environment variables:" -ForegroundColor White
Write-Host "     HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql" -ForegroundColor Gray
Write-Host "     HASURA_ADMIN_SECRET=your-admin-secret" -ForegroundColor Gray
Write-Host "     OPENROUTER_API_KEY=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" -ForegroundColor Gray
Write-Host ""

Write-Host "3️⃣ Deploy Frontend to Netlify:" -ForegroundColor Cyan
Write-Host "   - Push code to GitHub first" -ForegroundColor White
Write-Host "   - Visit: https://netlify.com" -ForegroundColor White
Write-Host "   - Connect GitHub repository" -ForegroundColor White
Write-Host "   - Set build: npm run build" -ForegroundColor White
Write-Host "   - Set publish: dist" -ForegroundColor White
Write-Host "   - Set base directory: project" -ForegroundColor White
Write-Host ""

Write-Host "4️⃣ Apply Database Schema:" -ForegroundColor Cyan
Write-Host "   - Install Hasura CLI: npm install -g hasura-cli" -ForegroundColor White
Write-Host "   - Configure: hasura init --endpoint https://your-subdomain.your-region.nhost.run/v1/graphql" -ForegroundColor White
Write-Host "   - Apply: hasura metadata apply" -ForegroundColor White
Write-Host "   - Apply: hasura migrate apply" -ForegroundColor White
Write-Host ""

Write-Host "5️⃣ Set Environment Variables in Netlify:" -ForegroundColor Cyan
Write-Host "   VITE_NHOST_SUBDOMAIN=your-subdomain" -ForegroundColor Gray
Write-Host "   VITE_NHOST_REGION=your-region" -ForegroundColor Gray
Write-Host "   VITE_HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql" -ForegroundColor Gray
Write-Host "   VITE_HASURA_GRAPHQL_WS_ENDPOINT=wss://your-subdomain.your-region.nhost.run/v1/graphql" -ForegroundColor Gray
Write-Host "   VITE_USE_MOCK_DATA=false" -ForegroundColor Gray
Write-Host ""

Write-Host "🎯 Final URLs:" -ForegroundColor Yellow
Write-Host "   Frontend: https://your-app.netlify.app" -ForegroundColor Green
Write-Host "   Backend: https://your-subdomain.your-region.nhost.run" -ForegroundColor Green
Write-Host "   n8n: https://your-app.railway.app" -ForegroundColor Green
Write-Host ""

Write-Host "📝 For Submission:" -ForegroundColor Cyan
Write-Host "   Name: [Your Name]" -ForegroundColor White
Write-Host "   Contact: [Your Phone Number]" -ForegroundColor White
Write-Host "   Deployed: https://your-app.netlify.app" -ForegroundColor White
Write-Host ""

Write-Host "💰 Cost: $0/month (all free tiers)" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to start deployment..."
