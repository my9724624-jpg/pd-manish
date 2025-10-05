#!/bin/bash

# AiSolutionPro Production Deployment Script
# This script automates the deployment process for the AiSolutionPro platform

set -e  # Exit on any error

echo "🚀 AiSolutionPro Production Deployment Script"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18.x or higher."
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm."
        exit 1
    fi
    
    # Check Vercel CLI
    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI not found. Installing..."
        npm install -g vercel
    fi
    
    print_success "Prerequisites check completed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    npm install
    print_success "Dependencies installed successfully"
}

# Run linting and type checking
run_quality_checks() {
    print_status "Running code quality checks..."
    
    # Run ESLint
    print_status "Running ESLint..."
    npm run lint
    
    # Run TypeScript type checking
    print_status "Running TypeScript type checking..."
    npx tsc --noEmit
    
    print_success "Code quality checks passed"
}

# Build the project
build_project() {
    print_status "Building the project..."
    npm run build
    print_success "Project built successfully"
}

# Test the build locally
test_build() {
    print_status "Testing the build locally..."
    
    # Start preview server in background
    npm run preview &
    PREVIEW_PID=$!
    
    # Wait for server to start
    sleep 5
    
    # Test if server is responding
    if curl -f http://localhost:4173 > /dev/null 2>&1; then
        print_success "Local build test passed"
    else
        print_error "Local build test failed"
        kill $PREVIEW_PID 2>/dev/null || true
        exit 1
    fi
    
    # Stop preview server
    kill $PREVIEW_PID 2>/dev/null || true
}

# Deploy to Vercel
deploy_to_vercel() {
    print_status "Deploying to Vercel..."
    
    # Check if user is logged in to Vercel
    if ! vercel whoami &> /dev/null; then
        print_warning "Not logged in to Vercel. Please login..."
        vercel login
    fi
    
    # Deploy to production
    vercel --prod --yes
    
    print_success "Deployment to Vercel completed"
}

# Post-deployment verification
verify_deployment() {
    print_status "Verifying deployment..."
    
    # Get the deployment URL
    DEPLOYMENT_URL=$(vercel ls --meta | grep "https://" | head -1 | awk '{print $2}')
    
    if [ -z "$DEPLOYMENT_URL" ]; then
        print_error "Could not retrieve deployment URL"
        return 1
    fi
    
    print_status "Testing deployment at: $DEPLOYMENT_URL"
    
    # Test health endpoint
    if curl -f "$DEPLOYMENT_URL/health" > /dev/null 2>&1; then
        print_success "Health check passed"
    else
        print_error "Health check failed"
        return 1
    fi
    
    # Test API endpoints
    if curl -f "$DEPLOYMENT_URL/api/testimonials" > /dev/null 2>&1; then
        print_success "API endpoints are responding"
    else
        print_error "API endpoints are not responding"
        return 1
    fi
    
    print_success "Deployment verification completed"
    print_success "🎉 Application successfully deployed to: $DEPLOYMENT_URL"
}

# Environment variable check
check_environment_variables() {
    print_status "Checking environment variables..."
    
    # List of required environment variables
    REQUIRED_VARS=(
        "MONGO_URI"
        "JWT_SECRET"
        "REDIS_HOST"
        "SMTP_HOST"
        "SMTP_USER"
        "SMTP_PASS"
    )
    
    # Check if environment variables are set in Vercel
    for var in "${REQUIRED_VARS[@]}"; do
        if vercel env ls | grep -q "$var"; then
            print_success "✓ $var is configured"
        else
            print_error "✗ $var is not configured"
            print_warning "Please set $var using: vercel env add $var"
        fi
    done
}

# Main deployment function
main() {
    echo
    print_status "Starting deployment process..."
    echo
    
    # Run all deployment steps
    check_prerequisites
    echo
    
    install_dependencies
    echo
    
    run_quality_checks
    echo
    
    build_project
    echo
    
    test_build
    echo
    
    check_environment_variables
    echo
    
    deploy_to_vercel
    echo
    
    verify_deployment
    echo
    
    print_success "🚀 Deployment completed successfully!"
    print_status "Next steps:"
    echo "  1. Test all functionality on the deployed site"
    echo "  2. Monitor logs with: vercel logs <domain>"
    echo "  3. Set up monitoring and alerts"
    echo "  4. Configure custom domain if needed"
}

# Handle script termination
cleanup() {
    print_warning "Deployment interrupted. Cleaning up..."
    # Kill any background processes
    jobs -p | xargs -r kill 2>/dev/null || true
    exit 1
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Run main function
main "$@"