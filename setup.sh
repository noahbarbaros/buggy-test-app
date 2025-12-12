#!/bin/bash

echo "🐛 Setting up Buggy Test Repository"
echo "===================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
  echo "Initializing git repository..."
  git init
  git add .
  git commit -m "Initial commit: Add intentionally buggy code for testing"
  git branch -M main
  echo "✅ Git repository initialized"
else
  echo "⚠️  Git repository already exists"
fi

echo ""
echo "📝 Next steps:"
echo "1. Go to GitHub and create a new repository (e.g., 'buggy-test-app')"
echo "2. Run this command (replace with your repo URL):"
echo ""
echo "   git remote add origin https://github.com/noahbarbaros/buggy-test-app.git"
echo "   git push -u origin main"
echo ""
echo "3. Create the issues listed in README.md"
echo "4. Assign them to yourself"
echo "5. Go back to your Focus Mode dashboard and hit Refresh!"
echo ""
echo "🎉 Your dashboard will light up with issues!"

