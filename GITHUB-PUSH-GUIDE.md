# Complete Guide: Push Code to GitHub

## Step 1: Install Git (If Not Already Installed)

### Download and Install Git

1. **Download Git for Windows:**
   - Visit: https://git-scm.com/download/win
   - Click the download button (it will detect your system automatically)

2. **Run the Installer:**
   - Double-click the downloaded `.exe` file
   - **IMPORTANT**: During installation, make sure to check:
     - ✅ "Add Git to PATH" (this is crucial!)
   - Click "Next" through the installation wizard
   - Use default settings for everything else

3. **Restart Your Terminal:**
   - Close and reopen PowerShell/Command Prompt
   - Or restart Cursor/VS Code

4. **Verify Installation:**
   ```powershell
   git --version
   ```
   You should see something like: `git version 2.x.x`

---

## Step 2: Configure Git (First Time Only)

Set your name and email (GitHub will use this for commits):

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and email (the one associated with your GitHub account).

---

## Step 3: Navigate to Project Directory

```powershell
cd "c:\Users\Akshata\greeting app"
```

---

## Step 4: Initialize Git Repository

```powershell
git init
```

This creates a new Git repository in your project folder.

---

## Step 5: Add Remote Repository

Connect your local repository to GitHub:

```powershell
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git
```

**Note**: If you get "remote origin already exists", run this first:
```powershell
git remote remove origin
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git
```

---

## Step 6: Add All Files

Stage all files for commit:

```powershell
git add .
```

This adds all files (except those in `.gitignore`).

---

## Step 7: Create First Commit

```powershell
git commit -m "Initial commit: Modern greeting web app with animated celebrations

- Implemented greeting functionality with name input
- Added 3 random animations: confetti, party popper, glowing burst
- Ensured animations don't overlap with proper cleanup
- Created centered, modern UI design
- Added comprehensive test suite with Playwright
- Included manual testing checklist and documentation"
```

---

## Step 8: Set Main Branch

```powershell
git branch -M main
```

This ensures your branch is named `main` (GitHub's default).

---

## Step 9: Push to GitHub

```powershell
git push -u origin main
```

---

## Step 10: Authentication

When you run `git push`, GitHub will ask for authentication. You have **two options**:

### Option A: Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Give it a name: "Greeting App Push"
   - Select expiration: Choose your preference (90 days, 1 year, or no expiration)
   - **Select scopes**: Check ✅ `repo` (this gives full repository access)
   - Click "Generate token"
   - **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)

2. **Use Token When Prompted:**
   - When Git asks for **Username**: Enter your GitHub username
   - When Git asks for **Password**: **Paste the token** (not your GitHub password)

### Option B: GitHub CLI (Alternative)

If you prefer, you can use GitHub CLI:

```powershell
# Install GitHub CLI (if not installed)
winget install GitHub.cli

# Authenticate
gh auth login

# Then push
git push -u origin main
```

---

## Troubleshooting

### "git is not recognized"
- **Solution**: Git is not installed or not in PATH
- Install Git from https://git-scm.com/download/win
- Make sure to check "Add Git to PATH" during installation
- Restart your terminal after installation

### "remote origin already exists"
- **Solution**: Remove and re-add:
  ```powershell
  git remote remove origin
  git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git
  ```

### "Authentication failed" or "Permission denied"
- **Solution**: Use a Personal Access Token instead of password
- Follow Step 10 Option A above
- Make sure the token has `repo` scope

### "Repository not found"
- **Solution**: Verify the repository exists at: https://github.com/Akshatapatildev-08/greeting-app.git
- Make sure you have write access to the repository
- Check that you're using the correct repository URL

### "Failed to push some refs"
- **Solution**: If the repository has a README or other files, you may need to pull first:
  ```powershell
  git pull origin main --allow-unrelated-histories
  git push -u origin main
  ```

---

## Quick Command Reference

Copy and paste these commands in order:

```powershell
# Navigate to project
cd "c:\Users\Akshata\greeting app"

# Initialize Git
git init

# Add remote
git remote add origin https://github.com/Akshatapatildev-08/greeting-app.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: Modern greeting web app with animated celebrations

- Implemented greeting functionality with name input
- Added 3 random animations: confetti, party popper, glowing burst
- Ensured animations don't overlap with proper cleanup
- Created centered, modern UI design
- Added comprehensive test suite with Playwright
- Included manual testing checklist and documentation"

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Verify Success

After pushing, visit your repository:
https://github.com/Akshatapatildev-08/greeting-app

You should see all your files there! 🎉
