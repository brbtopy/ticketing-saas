# IT Support Request Platform - Deployment Script
# This script supports both local development and Docker deployment with environment variables

param(
    [Parameter(Mandatory=$false)]
    [ValidateSet("local", "docker", "production")]
    [string]$Environment = "local"
)

Write-Host "IT Support Request Platform Deployment" -ForegroundColor Green
Write-Host "Environment: $Environment" -ForegroundColor Yellow

switch ($Environment) {
    "local" {
        Write-Host "Local Development Setup:" -ForegroundColor Blue
        Write-Host "1. Create .env file from env.example:" -ForegroundColor White
        Write-Host "   Copy-Item env.example .env" -ForegroundColor Gray
        Write-Host ""
        Write-Host "2. Start PostgreSQL (if not running):" -ForegroundColor White
        Write-Host "   docker run -d --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 postgres:15" -ForegroundColor Gray
        Write-Host ""
        Write-Host "3. Start Backend:" -ForegroundColor White
        Write-Host "   cd backend/Api" -ForegroundColor Gray
        Write-Host "   dotnet run" -ForegroundColor Gray
        Write-Host ""
        Write-Host "4. Start Frontend (new terminal):" -ForegroundColor White
        Write-Host "   cd frontend" -ForegroundColor Gray
        Write-Host "   npm run dev" -ForegroundColor Gray
        Write-Host ""
        Write-Host "Access the application at: http://localhost:3000" -ForegroundColor Green
    }
    
    "docker" {
        Write-Host "Starting Docker Environment..." -ForegroundColor Blue
        
        # Check if .env file exists, if not create from example
        if (-not (Test-Path ".env")) {
            Write-Host "Creating .env file from template..." -ForegroundColor Yellow
            Copy-Item "env.example" ".env"
            Write-Host "Please update .env file with your actual values!" -ForegroundColor Red
        }
        
        Write-Host "Building and starting containers..." -ForegroundColor Blue
        docker compose up --build -d
        
        Write-Host "Waiting for services to start..." -ForegroundColor Yellow
        Start-Sleep -Seconds 10
        
        Write-Host "Application URLs:" -ForegroundColor Green
        Write-Host "   Frontend: http://localhost" -ForegroundColor White
        Write-Host "   Backend API: http://localhost:5000" -ForegroundColor White
        Write-Host "   Database: localhost:5432" -ForegroundColor White
        
        Write-Host ""
        Write-Host "To view logs: docker compose logs -f" -ForegroundColor Blue
        Write-Host "To stop: docker compose down" -ForegroundColor Blue
    }
    
    "production" {
        Write-Host "Production Deployment Guide:" -ForegroundColor Blue
        Write-Host "1. Set up production environment variables:" -ForegroundColor White
        Write-Host "   - Update JWT_SECRET with a strong secret" -ForegroundColor Gray
        Write-Host "   - Configure production database connection" -ForegroundColor Gray
        Write-Host "   - Set ASPNETCORE_ENVIRONMENT=Production" -ForegroundColor Gray
        Write-Host ""
        Write-Host "2. Deploy to your cloud provider:" -ForegroundColor White
        Write-Host "   - AWS ECS: See DEPLOYMENT.md" -ForegroundColor Gray
        Write-Host "   - Azure Container Instances" -ForegroundColor Gray
        Write-Host "   - Google Cloud Run" -ForegroundColor Gray
        Write-Host ""
        Write-Host "For detailed instructions, see DEPLOYMENT.md" -ForegroundColor Blue
    }
}

Write-Host ""
Write-Host "Deployment script completed!" -ForegroundColor Green
