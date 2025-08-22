# Deployment Guide

This guide will walk you through deploying your chatbot application to production.

## Prerequisites

- GitHub repository with your chatbot code
- Netlify account (free tier available)
- OpenRouter API key
- Nhost account (for production backend)

## Option 1: Deploy to Netlify (Frontend Only)

### Step 1: Prepare Your Repository

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Ensure your repository is public** (required for free Netlify tier)

### Step 2: Deploy to Netlify

1. **Go to [Netlify](https://netlify.com)** and sign in
2. **Click "New site from Git"**
3. **Choose GitHub** and authorize Netlify
4. **Select your repository**
5. **Configure build settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` (or your project's version)

6. **Click "Deploy site"**

### Step 3: Configure Environment Variables

1. **Go to Site settings > Environment variables**
2. **Add the following variables**:

```env
VITE_NHOST_SUBDOMAIN=your-nhost-subdomain
VITE_NHOST_REGION=your-nhost-region
VITE_HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
VITE_HASURA_GRAPHQL_WS_ENDPOINT=wss://your-subdomain.your-region.nhost.run/v1/graphql
```

3. **Redeploy** your site after adding environment variables

### Step 4: Test Your Deployment

1. Visit your Netlify URL
2. Test authentication flow
3. Test chat functionality
4. Verify real-time updates work

## Option 2: Full Production Deployment (Recommended)

### Step 1: Set Up Nhost Cloud Backend

1. **Go to [Nhost](https://nhost.io)** and create an account
2. **Create a new project**
3. **Wait for project setup** (takes a few minutes)
4. **Note your project details**:
   - Subdomain
   - Region
   - Hasura admin secret

### Step 2: Configure Nhost Database

1. **Go to Hasura Console** in your Nhost project
2. **Apply the metadata** from your local project:
   ```bash
   cd hasura
   hasura metadata apply --endpoint https://your-subdomain.your-region.nhost.run/v1/graphql --admin-secret your-admin-secret
   ```

3. **Apply the migrations**:
   ```bash
   hasura migrate apply --endpoint https://your-subdomain.your-region.nhost.run/v1/graphql --admin-secret your-admin-secret
   ```

### Step 3: Deploy n8n Workflow

1. **Deploy n8n to a cloud provider**:
   - **Railway** (recommended for simplicity)
   - **DigitalOcean**
   - **AWS/GCP/Azure**

2. **Import your workflow** from `n8n-workflow.json`

3. **Configure environment variables**:
   ```env
   HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
   HASURA_ADMIN_SECRET=your-admin-secret
   OPENROUTER_API_KEY=your-openrouter-api-key
   ```

4. **Update Hasura Action** to point to your n8n instance:
   ```yaml
   # In hasura/metadata/actions.yaml
   handler: "https://your-n8n-instance.com/webhook/chatbot"
   ```

### Step 4: Update Frontend Environment

1. **Update your local `.env`**:
   ```env
   VITE_NHOST_SUBDOMAIN=your-subdomain
   VITE_NHOST_REGION=your-region
   VITE_HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
   VITE_HASURA_GRAPHQL_WS_ENDPOINT=wss://your-subdomain.your-region.nhost.run/v1/graphql
   ```

2. **Commit and push changes**:
   ```bash
   git add .
   git commit -m "Update production configuration"
   git push origin main
   ```

3. **Netlify will automatically redeploy**

## Environment Variables Reference

### Frontend (.env)

```env
# Nhost Configuration
VITE_NHOST_SUBDOMAIN=your-subdomain
VITE_NHOST_REGION=your-region

# Hasura Configuration
VITE_HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
VITE_HASURA_GRAPHQL_WS_ENDPOINT=wss://your-subdomain.your-region.nhost.run/v1/graphql
```

### n8n Environment

```env
# Hasura Configuration
HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
HASURA_ADMIN_SECRET=your-admin-secret

# OpenRouter Configuration
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

## Production Checklist

- [ ] **Backend Services**:
  - [ ] Nhost project created and configured
  - [ ] Hasura metadata and migrations applied
  - [ ] n8n workflow deployed and configured
  - [ ] OpenRouter API key configured

- [ ] **Frontend**:
  - [ ] Environment variables set in Netlify
  - [ ] Site deployed successfully
  - [ ] Authentication working
  - [ ] Chat functionality working
  - [ ] Real-time updates working

- [ ] **Security**:
  - [ ] HTTPS enabled
  - [ ] Environment variables secured
  - [ ] CORS properly configured
  - [ ] Row-level security working

## Troubleshooting Production Issues

### Common Problems

1. **CORS Errors**:
   - Check Nhost CORS settings
   - Verify frontend URL is allowed

2. **Authentication Failures**:
   - Verify Nhost project configuration
   - Check JWT secret configuration

3. **GraphQL Connection Issues**:
   - Verify Hasura endpoint URL
   - Check admin secret

4. **n8n Webhook Failures**:
   - Verify webhook URL is accessible
   - Check environment variables
   - Test OpenRouter API key

### Debugging Steps

1. **Check browser console** for frontend errors
2. **Check Netlify function logs** if using functions
3. **Check n8n execution logs** for workflow issues
4. **Check Hasura logs** in Nhost dashboard
5. **Test API endpoints** with tools like Postman

## Performance Optimization

1. **Enable Netlify optimizations**:
   - Asset optimization
   - Image optimization
   - Minification

2. **Configure caching headers**:
   - Static assets: 1 year
   - API responses: 5 minutes

3. **Enable CDN** (automatic with Netlify)

## Monitoring and Analytics

1. **Netlify Analytics** (built-in)
2. **Hasura Monitoring** (in Nhost dashboard)
3. **n8n Execution History**
4. **Custom error tracking** (optional)

## Cost Estimation

### Free Tier (Development)
- **Netlify**: Free
- **Nhost**: Free tier available
- **OpenRouter**: Free tier available
- **n8n**: Self-hosted (free)

### Production (Recommended)
- **Netlify**: Free (or $19/month for Pro)
- **Nhost**: $25/month (Starter plan)
- **OpenRouter**: Pay-per-use (very affordable)
- **n8n**: $20/month (Cloud) or self-hosted

## Support and Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Nhost Documentation](https://docs.nhost.io/)
- [Hasura Documentation](https://hasura.io/docs/)
- [n8n Documentation](https://docs.n8n.io/)
- [OpenRouter Documentation](https://openrouter.ai/docs)

## Next Steps

After successful deployment:

1. **Set up custom domain** (optional)
2. **Configure SSL certificates** (automatic with Netlify)
3. **Set up monitoring and alerts**
4. **Plan for scaling** as your user base grows
5. **Consider backup strategies** for your data
