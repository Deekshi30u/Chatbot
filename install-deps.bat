@echo off
echo 📦 Installing new dependencies for Chatbot Application...

echo.
echo 🔧 Installing GraphQL and authentication packages...
npm install @apollo/client graphql graphql-ws subscriptions-transport-ws nhost-js-sdk uuid

echo.
echo 🔧 Installing development dependencies...
npm install --save-dev @types/uuid

echo.
echo ✅ Dependencies installed successfully!
echo.
echo 🚀 Next steps:
echo    1. Run setup-backend.bat to start backend services
echo    2. Update .env with your configuration
echo    3. Run npm run dev to start the frontend
echo.
pause
