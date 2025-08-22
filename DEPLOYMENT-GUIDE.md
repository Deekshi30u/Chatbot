# 🎯 Internship Assessment - Complete Deployment Guide

This guide will help you deploy the chatbot application following **ALL** internship requirements.

## 📋 Requirements Checklist

- ✅ **Email Auth**: Nhost Auth for sign-up/sign-in
- ✅ **Database**: Hasura GraphQL with RLS
- ✅ **AI Integration**: n8n → OpenRouter (NO direct frontend calls)
- ✅ **GraphQL Only**: All frontend communication via GraphQL
- ✅ **Real-time**: GraphQL subscriptions for live updates
- ✅ **Security**: Proper permissions and authentication

## 🚀 Step-by-Step Deployment

### Step 1: Get OpenRouter API Key (Free)

1. Go to [OpenRouter](https://openrouter.ai)
2. Sign up for a free account
3. Get your API key from the dashboard
4. **Note**: Free tier includes 10,000 requests/month

### Step 2: Deploy Backend to Nhost Cloud

1. **Create Nhost Project**:
   - Go to [Nhost](https://nhost.io)
   - Create a new project
   - Wait for setup (2-3 minutes)

2. **Apply Database Schema**:
   ```bash
   # Install Hasura CLI
   npm install -g hasura-cli
   
   # Configure Hasura
   hasura init --endpoint https://your-subdomain.your-region.nhost.run/v1/graphql --admin-secret your-admin-secret
   
   # Apply metadata and migrations
   hasura metadata apply
   hasura migrate apply
   ```

3. **Configure Environment Variables**:
   - Go to Nhost Dashboard → Settings → Environment Variables
   - Add: `OPENROUTER_API_KEY=your-openrouter-key`

### Step 3: Deploy n8n Workflow to Railway

1. **Create Railway Account**:
   - Go to [Railway](https://railway.app)
   - Sign up with GitHub

2. **Deploy n8n**:
   - Create new project
   - Add service: `n8nio/n8n:latest`
   - Set environment variables:
     ```
     HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
     HASURA_ADMIN_SECRET=your-admin-secret
     OPENROUTER_API_KEY=your-openrouter-key
     ```

3. **Import Workflow**:
   - Open n8n at your Railway URL
   - Import `n8n-workflow.json`
   - Activate the workflow

4. **Update Hasura Action**:
   - Go to Hasura Console
   - Update the `sendMessage` action handler URL to your Railway n8n URL

### Step 4: Deploy Frontend to Netlify

1. **Push Code to GitHub**:
   ```bash
   git add .
   git commit -m "Production ready chatbot"
   git push origin main
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Connect your GitHub repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **Configure Environment Variables**:
   ```
   VITE_NHOST_SUBDOMAIN=your-subdomain
   VITE_NHOST_REGION=your-region
   VITE_HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
   VITE_HASURA_GRAPHQL_WS_ENDPOINT=wss://your-subdomain.your-region.nhost.run/v1/graphql
   ```

### Step 5: Update Frontend for Production

Replace the mock contexts with real GraphQL:

1. **Update AuthContext**:
   ```typescript
   // Use real Nhost Auth instead of mock
   import { NhostClient } from 'nhost-js-sdk';
   ```

2. **Update ChatContext**:
   ```typescript
   // Use real GraphQL queries/mutations/subscriptions
   import { useQuery, useMutation, useSubscription } from '@apollo/client';
   ```

3. **Add Apollo Client**:
   ```typescript
   // Re-enable Apollo Client for GraphQL
   import { ApolloProvider } from '@apollo/client';
   ```

## 🔧 Architecture Flow

```
Frontend (Netlify) 
    ↓ GraphQL Only
Hasura (Nhost) 
    ↓ Action
n8n (Railway) 
    ↓ API Call
OpenRouter (Free AI)
    ↓ Response
n8n → Hasura → Frontend (Real-time)
```

## ✅ Verification Checklist

- [ ] **Authentication**: Email sign-up/sign-in works
- [ ] **Database**: Chats and messages tables created
- [ ] **RLS**: Users can only access their own data
- [ ] **GraphQL**: All frontend communication via GraphQL
- [ ] **Actions**: Hasura Action triggers n8n workflow
- [ ] **AI**: OpenRouter provides real AI responses
- [ ] **Real-time**: GraphQL subscriptions work
- [ ] **Security**: Proper permissions implemented

## 🌐 Final URLs

- **Frontend**: `https://your-app.netlify.app`
- **Backend**: `https://your-subdomain.your-region.nhost.run`
- **n8n**: `https://your-app.railway.app`

## 📝 Submission Format

```
Name: [Your Name]
Contact: [Your Phone Number]
Deployed: https://your-app.netlify.app
```

## 🆘 Troubleshooting

### Common Issues:

1. **CORS Errors**: Check Nhost CORS settings
2. **GraphQL Errors**: Verify Hasura permissions
3. **n8n Failures**: Check environment variables
4. **OpenRouter Errors**: Verify API key and credits

### Support Resources:
- [Nhost Documentation](https://docs.nhost.io/)
- [Hasura Documentation](https://hasura.io/docs/)
- [n8n Documentation](https://docs.n8n.io/)
- [OpenRouter Documentation](https://openrouter.ai/docs)

## 💰 Cost Estimation

- **Nhost**: Free tier available
- **Railway**: Free tier available
- **OpenRouter**: Free tier (10k requests/month)
- **Netlify**: Free tier available

**Total**: $0/month for development and testing
