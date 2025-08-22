# Chatbot Application

A full-stack chatbot application built with React, Hasura GraphQL, n8n workflow automation, and OpenRouter AI.

## Features

- 🔐 **Authentication**: Email-based sign-up/sign-in with Nhost Auth
- 💬 **Real-time Chat**: Live chat system with GraphQL subscriptions
- 🤖 **AI Chatbot**: Powered by OpenRouter AI models via n8n workflows
- 🗄️ **Database**: PostgreSQL with Hasura GraphQL and Row-Level Security
- 🔒 **Security**: Proper permissions and authentication for all operations
- 📱 **Modern UI**: Built with React, TypeScript, and Tailwind CSS

## Architecture

```
Frontend (React) → Hasura GraphQL → n8n Workflow → OpenRouter AI
                     ↓
                PostgreSQL Database
```

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ and npm
- OpenRouter API key (free tier available)
- Hasura CLI (optional, for advanced management)

## Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd project
npm install
```

### 2. Environment Configuration

Copy the environment template and update with your values:

```bash
cp env.example .env
```

Update `.env` with your actual configuration:

```env
# Nhost Configuration
NHOST_SUBDOMAIN=your-subdomain
NHOST_REGION=your-region

# Hasura Configuration
HASURA_GRAPHQL_ENDPOINT=https://your-subdomain.your-region.nhost.run/v1/graphql
HASURA_ADMIN_SECRET=your-admin-secret

# OpenRouter Configuration
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

# n8n Configuration
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/chatbot
N8N_API_KEY=your-n8n-api-key
```

### 3. Start Backend Services

#### Option A: Automated Setup (Recommended)

**Windows:**
```bash
setup-backend.bat
```

**Linux/Mac:**
```bash
chmod +x setup-backend.sh
./setup-backend.sh
```

#### Option B: Manual Setup

```bash
# Start services
docker-compose up -d

# Wait for services to be ready (30 seconds)
sleep 30

# Apply Hasura metadata and migrations
cd hasura
hasura metadata apply --endpoint http://localhost:8080 --admin-secret myadminsecretkey
hasura migrate apply --endpoint http://localhost:8080 --admin-secret myadminsecretkey
cd ..
```

### 4. Configure n8n Workflow

1. Open n8n at http://localhost:5678
2. Login with admin/admin123
3. Import the workflow from `n8n-workflow.json`
4. Update environment variables in n8n:
   - `HASURA_GRAPHQL_ENDPOINT`
   - `HASURA_ADMIN_SECRET`
   - `OPENROUTER_API_KEY`

### 5. Start Frontend

```bash
npm run dev
```

Visit http://localhost:5173 to see your application!

## Development

### Project Structure

```
project/
├── src/
│   ├── components/          # React components
│   ├── contexts/           # React contexts (Auth, Chat)
│   ├── graphql/            # GraphQL queries and mutations
│   ├── lib/                # Utility libraries
│   └── types/              # TypeScript type definitions
├── hasura/                 # Hasura configuration
│   ├── metadata/           # Table and permission metadata
│   ├── migrations/         # Database migrations
│   └── config.yaml         # Hasura configuration
├── n8n-workflow.json       # n8n workflow configuration
├── docker-compose.yml      # Backend services
└── README.md              # This file
```

### Key Components

- **AuthContext**: Handles Nhost authentication
- **ChatContext**: Manages chat state and GraphQL operations
- **GraphQL Client**: Apollo Client with Hasura integration
- **n8n Workflow**: Processes messages and calls OpenRouter AI

### Database Schema

#### Tables

- **chats**: User chat sessions
- **messages**: Individual chat messages
- **users**: User accounts (from Nhost Auth)

#### Permissions

- Row-Level Security (RLS) enabled
- Users can only access their own data
- Proper CRUD permissions for authenticated users

## Deployment

### Netlify Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Add environment variables in Netlify dashboard

### Production Backend

1. **Nhost Cloud** (Recommended):
   - Deploy to Nhost Cloud for managed backend
   - Update environment variables
   - Configure custom domain

2. **Self-hosted**:
   - Deploy Docker services to your server
   - Set up SSL certificates
   - Configure production environment variables

## API Endpoints

### GraphQL Endpoint
- **Local**: http://localhost:8080/v1/graphql
- **Production**: Your Nhost endpoint

### n8n Webhook
- **Local**: http://localhost:5678/webhook/chatbot
- **Production**: Your n8n instance webhook URL

## Troubleshooting

### Common Issues

1. **Docker services not starting**:
   - Check Docker is running
   - Verify ports are available
   - Check Docker Compose version

2. **Hasura connection errors**:
   - Wait for PostgreSQL to be ready
   - Check admin secret configuration
   - Verify metadata and migrations

3. **n8n workflow issues**:
   - Check environment variables
   - Verify webhook URL configuration
   - Test OpenRouter API key

4. **Frontend authentication errors**:
   - Verify Nhost configuration
   - Check CORS settings
   - Ensure proper JWT configuration

### Logs

```bash
# View all service logs
docker-compose logs

# View specific service logs
docker-compose logs hasura
docker-compose logs n8n
docker-compose logs postgres
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review Hasura and n8n documentation
3. Open an issue in the repository

## Acknowledgments

- [Hasura](https://hasura.io/) for GraphQL engine
- [n8n](https://n8n.io/) for workflow automation
- [OpenRouter](https://openrouter.ai/) for AI models
- [Nhost](https://nhost.io/) for backend services"# Chatbot" 
