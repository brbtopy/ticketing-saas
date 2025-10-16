# 🧰 IT Support Request Platform

A full-stack IT support ticket management system built with React, .NET 8, and PostgreSQL. Users can create and track support tickets while admins can manage and resolve them.

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication with secure secrets
- Role-based access control (User/Admin)
- BCrypt password hashing

### 🎫 Ticket Management
- Create support tickets with title, description, and priority
- Track ticket status (Open → In Progress → Resolved → Closed)
- Priority levels (Low, Medium, High, Critical)
- User-specific ticket views

### 👨‍💼 Admin Features
- View all tickets from all users
- Update ticket status and priority
- User management capabilities
- Full system administration

### 🎨 Modern UI
- Responsive design with beautiful gradients
- Intuitive navigation
- Mobile-friendly interface
- TypeScript for type safety

### 🔒 Security Features
- Environment variable configuration
- Secure Docker deployment
- Database isolation
- Resource limits and health checks

## 🚀 Quick Start

### Prerequisites
- Docker Desktop
- .NET 8 SDK (for local development)
- Node.js 20+ (for local development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd it-request-saas
   ```

2. **Start the application**
   ```powershell
   .\deploy-with-env.ps1 -Environment docker
   ```

3. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:5000
   - Swagger UI: http://localhost:5000/swagger (Development only)

### Local Development

1. **Create environment file**
   ```powershell
   Copy-Item env.example .env
   # Edit .env with your secure values
   ```

2. **Start the database**
   ```powershell
   docker compose up -d db
   ```

3. **Start the backend** (Terminal 1)
   ```powershell
   cd backend/Api
   dotnet run
   ```

4. **Start the frontend** (Terminal 2)
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## 🏗️ Architecture

### Backend (.NET 8 Web API)
- **Authentication**: JWT with BCrypt password hashing
- **Database**: PostgreSQL with Entity Framework Core
- **API**: RESTful endpoints for tickets and authentication
- **Security**: Role-based authorization

### Frontend (React + Vite)
- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Context API

### Database (PostgreSQL)
- **Users**: Authentication and user management
- **Tickets**: Support ticket storage and tracking
- **Migrations**: Entity Framework migrations

## 📁 Project Structure

```
it-request-saas/
├── backend/
│   └── Api/                    # .NET Web API
│       ├── Controllers/        # API Controllers
│       ├── Models/            # Database Models
│       ├── DTOs/              # Data Transfer Objects
│       ├── Services/          # Business Logic
│       └── Migrations/        # Database Migrations
├── frontend/
│   ├── src/
│   │   ├── pages/             # React Pages
│   │   ├── context/           # React Context
│   │   └── services/          # API Services
│   └── Dockerfile
├── docker-compose.yml         # Secure Docker orchestration
├── deploy-with-env.ps1        # Deployment script
├── env.example               # Environment template
├── README.md                 # This file
└── LICENSE                   # MIT License
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Tickets
- `GET /api/tickets` - Get tickets (filtered by role)
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/{id}` - Update ticket

### Health
- `GET /api/health` - Health check

## 🐳 Docker Deployment

The application is fully containerized with security best practices:

```powershell
# Using the deployment script (recommended)
.\deploy-with-env.ps1 -Environment docker

# Or manually with Docker Compose
docker compose up --build -d

# Stop services
docker compose down

# Stop and remove volumes (reset database)
docker compose down -v
```

### 🔒 Security Features
- Database port not exposed (internal network only)
- Environment variables for all secrets
- Resource limits and health checks
- Non-root user execution
- Production-ready configuration

## ☁️ Cloud Deployment

### AWS App Runner (Recommended)
1. Push images to ECR
2. Create App Runner services
3. Configure environment variables
4. Set up RDS PostgreSQL

### AWS ECS
1. Build and push images to ECR
2. Create ECS cluster and services
3. Configure load balancer and security groups

### AWS EKS
1. Create EKS cluster
2. Deploy using Kubernetes manifests
3. Configure ingress and load balancer

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

## 🔧 Environment Variables

The application uses environment variables for secure configuration. Copy `env.example` to `.env` and update the values:

```powershell
Copy-Item env.example .env
```

### Required Variables
- `POSTGRES_PASSWORD` - Database password
- `JWT_SECRET` - JWT signing secret (32+ characters)
- `ASPNETCORE_ENVIRONMENT` - Application environment (Production/Development)

### Optional Variables
- `ENCRYPTION_KEY` - For sensitive data encryption
- `ALLOWED_ORIGINS` - CORS allowed origins
- `RATE_LIMIT_PER_MINUTE` - API rate limiting

## 🛠️ Development

### Backend Development
```powershell
cd backend/Api
dotnet run
```

### Frontend Development
```powershell
cd frontend
npm install
npm run dev
```

### Database Migrations
```powershell
cd backend/Api
dotnet ef migrations add <MigrationName>
dotnet ef database update
```

## 🧪 Testing

### API Testing
Use the Swagger UI at http://localhost:5000/swagger for interactive API testing (Development only).

### Manual Testing
1. Register a new user
2. Create support tickets
3. Login as admin (see Admin Account section below)
4. Test admin features

## 📋 Admin Account

An admin account is created automatically when you first run the application:
- **Email**: admin@itsupport.com
- **Password**: Admin123!
- **Role**: Admin

### Creating Additional Admin Users
```powershell
# The admin user is created automatically on first run
# To create additional admin users, update their role in the database:
docker compose exec db psql -U postgres -d itsupport -c "UPDATE \"Users\" SET \"Role\" = 'Admin' WHERE \"Email\" = 'user@example.com';"
```

## 🔒 Security Features

- JWT token authentication with secure secrets
- BCrypt password hashing
- Role-based authorization
- CORS configuration for frontend
- Input validation and sanitization
- Environment variable configuration
- Database isolation (no external access)
- Resource limits and health checks
- Non-root container execution

## 🚀 Production Considerations

- ✅ Secure JWT secrets (configured via environment variables)
- ✅ Strong database passwords (auto-generated)
- ✅ Environment variable configuration
- ✅ Database isolation
- ✅ Resource limits
- ⚠️ Enable HTTPS/TLS (configure load balancer)
- ⚠️ Set up monitoring and logging
- ⚠️ Configure production CORS origins

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ using React, .NET 8, and PostgreSQL
