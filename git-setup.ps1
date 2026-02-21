# Git Setup Script for Greeting App
# Run this script after Git is installed

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "Adding remote repository..." -ForegroundColor Green
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git

Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Committing changes..." -ForegroundColor Green
git commit -m "Initial commit: Modern greeting web app with animated celebrations

- Implemented greeting functionality with name input
- Added 3 random animations: confetti, party popper, glowing burst
- Ensured animations don't overlap with proper cleanup
- Created centered, modern UI design
- Added comprehensive test suite with Playwright
- Included manual testing checklist and documentation"

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git branch -M main
git push -u origin main

Write-Host "Done! Your code has been pushed to GitHub." -ForegroundColor Green
