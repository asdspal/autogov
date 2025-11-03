#!/bin/bash

# Install frontend dependencies
echo "Installing frontend dependencies..."
npm install

# Build the project
echo "Building the project..."
npm run build

echo "Frontend setup complete! You can now run 'npm run dev' to start the development server."