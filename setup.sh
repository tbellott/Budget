#!/bin/bash

echo "🚀 Budget Dashboard - Setup & Launch"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm $(npm --version) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Dependencies installed successfully!"
echo ""
echo "🎉 Ready to launch!"
echo ""
echo "Run the following command to start the dev server:"
echo ""
echo "   npm run dev"
echo ""
echo "The app will open automatically at http://localhost:3000"
echo ""
