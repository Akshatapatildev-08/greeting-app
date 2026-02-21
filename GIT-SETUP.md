# Git Setup Instructions

## Prerequisites

**Git must be installed** on your system. If you see "git is not recognized", install Git first:

### Install Git on Windows

1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. **Important**: Check "Add Git to PATH" during installation
4. Restart your terminal/PowerShell after installation

---

## Quick Setup (Automated)

Once Git is installed, run the automated script:

```powershell
cd "c:\Users\Akshata\greeting app"
.\git-setup.ps1
```

---

## Manual Setup (Step by Step)

If you prefer to run commands manually:

### Step 1: Initialize Git Repository

```powershell
cd "c:\Users\Akshata\greeting app"
git init
```

### Step 2: Add Remote Repository

```powershell
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git
```

### Step 3: Add All Files

```powershell
git add .
```

### Step 4: Commit Changes

```powershell
git commit -m "Initial commit: Modern greeting web app with animated celebrations

- Implemented greeting functionality with name input
- Added 3 random animations: confetti, party popper, glowing burst
- Ensured animations don't overlap with proper cleanup
- Created centered, modern UI design
- Added comprehensive test suite with Playwright
- Included manual testing checklist and documentation"
```

### Step 5: Set Main Branch and Push

```powershell
git branch -M main
git push -u origin main
```

**Note**: You may be prompted for GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)
  - Create one at: https://github.com/settings/tokens
  - Select scope: `repo`

---

## Troubleshooting

### "git is not recognized"
- **Solution**: Install Git from https://git-scm.com/download/win
- Make sure to add Git to PATH during installation
- Restart your terminal after installation

### "remote origin already exists"
- **Solution**: Remove and re-add:
  ```powershell
  git remote remove origin
  git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git
  ```

### "Authentication failed" or "Permission denied"
- **Solution**: Use a Personal Access Token instead of password
  1. Go to: https://github.com/settings/tokens
  2. Click "Generate new token (classic)"
  3. Select scope: `repo`
  4. Copy the token and use it as your password when pushing

### "Repository not found"
- **Solution**: Make sure the repository exists at: https://github.com/Akshatapatildev-08/greeting-app.git
- Verify you have write access to the repository

---

## Verify Setup

After pushing, verify your code is on GitHub:

1. Visit: https://github.com/Akshatapatildev-08/greeting-app
2. You should see all your files there

---

## Files Included in Repository

The following files will be committed:
- ✅ `index.html` - Main app
- ✅ `css/styles.css` - Styling
- ✅ `js/app.js` - Logic & animations
- ✅ `tests/e2e.spec.js` - Test suite
- ✅ `package.json` - Dependencies
- ✅ `playwright.config.js` - Test config
- ✅ `README.md` - Documentation
- ✅ `RUN.md` - Run instructions
- ✅ `test-manual.html` - Manual testing checklist
- ✅ `.gitignore` - Git ignore rules

**Note**: `node_modules/` and other build artifacts are excluded via `.gitignore`
