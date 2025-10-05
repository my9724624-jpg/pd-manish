@echo off
setlocal enabledelayedexpansion

REM AiSolutionPro Production Deployment Script for Windows
REM This script automates the deployment process for the AiSolutionPro platform

echo.
echo 🚀 AiSolutionPro Production Deployment Script
echo ==============================================
echo.

REM Function to print status messages
:print_status
echo [INFO] %~1
goto :eof

:print_success
echo [SUCCESS] %~1
goto :eof

:print_warning
echo [WARNING] %~1
goto :eof

:print_error
echo [ERROR] %~1
goto :eof

REM Check if required tools are installed
:check_prerequisites
call :print_status "Checking prerequisites..."

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    call :print_error "Node.js is not installed. Please install Node.js 18.x or higher."
    exit /b 1
)

REM Check npm
npm --version >nul 2>&1
if errorlevel 1 (
    call :print_error "npm is not installed. Please install npm."
    exit /b 1
)

REM Check Vercel CLI
vercel --version >nul 2>&1
if errorlevel 1 (
    call :print_warning "Vercel CLI not found. Installing..."
    npm install -g vercel
    if errorlevel 1 (
        call :print_error "Failed to install Vercel CLI"
        exit /b 1
    )
)

call :print_success "Prerequisites check completed"
echo.
goto :eof

REM Install dependencies
:install_dependencies
call :print_status "Installing dependencies..."
npm install
if errorlevel 1 (
    call :print_error "Failed to install dependencies"
    exit /b 1
)
call :print_success "Dependencies installed successfully"
echo.
goto :eof

REM Run linting and type checking
:run_quality_checks
call :print_status "Running code quality checks..."

REM Run ESLint
call :print_status "Running ESLint..."
npm run lint
if errorlevel 1 (
    call :print_error "ESLint check failed"
    exit /b 1
)

REM Run TypeScript type checking
call :print_status "Running TypeScript type checking..."
npx tsc --noEmit
if errorlevel 1 (
    call :print_error "TypeScript type checking failed"
    exit /b 1
)

call :print_success "Code quality checks passed"
echo.
goto :eof

REM Build the project
:build_project
call :print_status "Building the project..."
npm run build
if errorlevel 1 (
    call :print_error "Build failed"
    exit /b 1
)
call :print_success "Project built successfully"
echo.
goto :eof

REM Check environment variables
:check_environment_variables
call :print_status "Checking environment variables..."

REM Check if user is logged in to Vercel
vercel whoami >nul 2>&1
if errorlevel 1 (
    call :print_warning "Not logged in to Vercel. Please login..."
    vercel login
    if errorlevel 1 (
        call :print_error "Vercel login failed"
        exit /b 1
    )
)

call :print_status "Checking required environment variables..."
vercel env ls

call :print_warning "Please ensure the following environment variables are set:"
echo   - MONGO_URI
echo   - JWT_SECRET
echo   - REDIS_HOST
echo   - SMTP_HOST
echo   - SMTP_USER
echo   - SMTP_PASS
echo.
echo Use 'vercel env add VARIABLE_NAME production' to set variables
echo.

set /p continue="Continue with deployment? (y/N): "
if /i not "%continue%"=="y" (
    call :print_warning "Deployment cancelled by user"
    exit /b 0
)
echo.
goto :eof

REM Deploy to Vercel
:deploy_to_vercel
call :print_status "Deploying to Vercel..."

vercel --prod --yes
if errorlevel 1 (
    call :print_error "Deployment failed"
    exit /b 1
)

call :print_success "Deployment to Vercel completed"
echo.
goto :eof

REM Post-deployment verification
:verify_deployment
call :print_status "Verifying deployment..."

REM Get deployment URL from user
echo.
echo Please check your deployment at the URL provided by Vercel above.
echo.
call :print_status "Manual verification steps:"
echo   1. Test the homepage loads correctly
echo   2. Test the /health endpoint
echo   3. Test API endpoints like /api/testimonials
echo   4. Test admin login functionality
echo   5. Test contact form submission
echo.

set /p verification="Did all tests pass? (y/N): "
if /i not "%verification%"=="y" (
    call :print_error "Deployment verification failed"
    echo Please check the logs with: vercel logs your-domain.com
    exit /b 1
)

call :print_success "Deployment verification completed"
echo.
goto :eof

REM Main deployment function
:main
call :print_status "Starting deployment process..."
echo.

call :check_prerequisites
call :install_dependencies
call :run_quality_checks
call :build_project
call :check_environment_variables
call :deploy_to_vercel
call :verify_deployment

call :print_success "🚀 Deployment completed successfully!"
echo.
call :print_status "Next steps:"
echo   1. Test all functionality on the deployed site
echo   2. Monitor logs with: vercel logs your-domain.com
echo   3. Set up monitoring and alerts
echo   4. Configure custom domain if needed
echo.
goto :eof

REM Run main function
call :main

pause