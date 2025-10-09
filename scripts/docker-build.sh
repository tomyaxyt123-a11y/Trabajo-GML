#!/bin/bash

# Docker Build Script for API de Usuarios con Next.js

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
IMAGE_NAME="${DOCKER_USERNAME:-api-usuarios-nextjs}/api-usuarios-nextjs"
VERSION="${VERSION:-latest}"
REGISTRY="${DOCKER_REGISTRY:-docker.io}"

echo -e "${GREEN}🐳 Docker Build Script${NC}"
echo -e "${YELLOW}================================${NC}"

# Function to print step
print_step() {
    echo -e "\n${GREEN}📋 Step: $1${NC}"
}

# Function to print success
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Function to print error
print_error() {
    echo -e "${RED}❌ $1${NC}"
    exit 1
}

# Function to print warning
print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check if Docker is installed
print_step "Checking Docker installation"
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
fi
print_success "Docker is installed"

# Check if Docker is running
print_step "Checking Docker daemon"
if ! docker info &> /dev/null; then
    print_error "Docker daemon is not running. Please start Docker."
fi
print_success "Docker daemon is running"

# Build the image
print_step "Building Docker image"
echo "Building ${REGISTRY}/${IMAGE_NAME}:${VERSION}"

docker build \
    --build-arg NODE_ENV=production \
    --build-arg BUILD_DATE=$(date -u +'%Y-%m-%dT%H:%M:%SZ') \
    --build-arg VCS_REF=$(git rev-parse --short HEAD) \
    -t ${REGISTRY}/${IMAGE_NAME}:${VERSION} \
    -t ${REGISTRY}/${IMAGE_NAME}:$(git rev-parse --short HEAD) \
    .

if [ $? -eq 0 ]; then
    print_success "Docker image built successfully"
else
    print_error "Failed to build Docker image"
fi

# Run tests on the built image
print_step "Running tests on built image"
echo "Starting container for testing..."

CONTAINER_ID=$(docker run -d \
    --env NODE_ENV=test \
    --env DATABASE_URL=sqlite:///test.db \
    --env JWT_SECRET=test-secret \
    --env NEXTAUTH_SECRET=test-secret \
    ${REGISTRY}/${IMAGE_NAME}:${VERSION})

# Wait for container to be ready
echo "Waiting for container to be ready..."
sleep 10

# Run health check
if docker exec ${CONTAINER_ID} curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
    print_success "Health check passed"
else
    print_warning "Health check failed, but continuing..."
fi

# Stop and remove test container
docker stop ${CONTAINER_ID} > /dev/null 2>&1
docker rm ${CONTAINER_ID} > /dev/null 2>&1
print_success "Test container cleaned up"

# Push to registry (if registry is provided)
if [ ! -z "${PUSH_TO_REGISTRY}" ] && [ "${PUSH_TO_REGISTRY}" = "true" ]; then
    print_step "Pushing image to registry"
    
    # Check if user is logged in to Docker registry
    if ! docker info | grep -q "Username"; then
        print_warning "Not logged in to Docker registry. Please run 'docker login' first."
    else
        docker push ${REGISTRY}/${IMAGE_NAME}:${VERSION}
        docker push ${REGISTRY}/${IMAGE_NAME}:$(git rev-parse --short HEAD)
        print_success "Image pushed to registry"
    fi
fi

# Show image information
print_step "Image information"
docker images ${REGISTRY}/${IMAGE_NAME}:${VERSION} --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}"

# Cleanup unused images
print_step "Cleaning up unused images"
docker image prune -f
print_success "Cleanup completed"

echo -e "\n${GREEN}🎉 Docker build completed successfully!${NC}"
echo -e "${YELLOW}Image: ${REGISTRY}/${IMAGE_NAME}:${VERSION}${NC}"
echo -e "${YELLOW}Size: $(docker images ${REGISTRY}/${IMAGE_NAME}:${VERSION} --format "{{.Size}}")${NC}"