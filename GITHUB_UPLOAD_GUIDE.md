# How to Upload Your Code to GitHub

## Step 1: Install Git

1. Download Git for Windows from: https://git-scm.com/download/win
2. Run the installer and follow the setup wizard (use default options)
3. After installation, restart your terminal/PowerShell

## Step 2: Verify Git Installation

Open PowerShell and run:
```powershell
git --version
```

If it shows a version number, Git is installed correctly.

## Step 3: Configure Git (First Time Only)

Set your name and email:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 4: Initialize Git Repository

Navigate to your project folder and initialize Git:
```powershell
cd D:\Projects\DEEPSOLV
git init
```

## Step 5: Add All Files

Add all your project files:
```powershell
git add .
```

## Step 6: Create Initial Commit

Commit your files:
```powershell
git commit -m "Initial commit: Pokédex Lite app"
```

## Step 7: Create GitHub Repository

1. Go to https://github.com and sign in (or create an account)
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it (e.g., "deepsolv" or "pokedex-lite")
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license (you already have these)
7. Click "Create repository"

## Step 8: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

## Step 9: Authenticate

When you run `git push`, you'll be prompted to authenticate:
- **Option 1 (Recommended)**: Use a Personal Access Token
  - Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
  - Generate a new token with `repo` permissions
  - Use this token as your password when prompted

- **Option 2**: Use GitHub Desktop (easier for beginners)
  - Download from: https://desktop.github.com/
  - It handles authentication automatically

## Alternative: Using GitHub Desktop (Easier Method)

1. Download and install GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop
3. Click "File" → "Add Local Repository"
4. Browse to `D:\Projects\DEEPSOLV`
5. Click "Publish repository" button
6. Choose a name and description
7. Click "Publish repository"

## Quick Command Summary

Once Git is installed, here's the complete sequence:

```powershell
# Navigate to project
cd D:\Projects\DEEPSOLV

# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## Future Updates

After making changes to your code:

```powershell
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting

**If you get authentication errors:**
- Use a Personal Access Token instead of password
- Or use GitHub Desktop for easier authentication

**If you get "repository not found" error:**
- Check that the repository name and username are correct
- Make sure the repository exists on GitHub

**If you get "nothing to commit" error:**
- Your files might already be committed
- Check with `git status`

