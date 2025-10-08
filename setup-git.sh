#!/bin/bash

echo "Setting up Git repository for Protractor to Playwright Converter..."
echo

echo "Initializing Git repository..."
git init

echo
echo "Adding all files to Git..."
git add .

echo
echo "Creating initial commit..."
git commit -m "Initial commit: Protractor to Playwright Converter

- Full-stack web application for converting Protractor tests to Playwright
- React frontend with Vite and Tailwind CSS
- Node.js/Express backend with Socket.io
- Real-time conversion progress tracking
- Drag and drop file upload interface
- Side-by-side code comparison
- Download converted projects as ZIP files"

echo
echo "✅ Git repository initialized successfully!"
echo
echo "Next steps:"
echo "1. Create a new repository on GitHub/GitLab"
echo "2. Add remote origin: git remote add origin YOUR_REPO_URL"
echo "3. Push to remote: git push -u origin main"
echo
echo "Repository is ready for version control!"
