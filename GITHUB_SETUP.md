# GitHub Setup Guide for Job Platform

This document provides step-by-step instructions to push your Job Platform repository to GitHub.

## Prerequisites

- GitHub account (create at https://github.com)
- Git installed on your machine
- SSH key configured or GitHub personal access token ready

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. **Repository name**: `job-platform`
3. **Description**: 
   ```
   A modern full-stack job board application built with Next.js, Express.js, and MongoDB. 
   Features job browsing, searching, filtering, applications, and admin dashboard.
   ```
4. **Visibility**: Choose "Public" or "Private"
5. **Initialize repository**: Leave unchecked (we already have local commits)
6. Click **"Create repository"**

## Step 2: Add Remote Repository

After creating the repository on GitHub, you'll see a page with commands. Copy your repository URL.

In your terminal, navigate to the project directory and add the remote:

```bash
cd /Users/pankajroy/Desktop/Work

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/job-platform.git

# Verify remote was added
git remote -v
```

Output should be:
```
origin  https://github.com/YOUR_USERNAME/job-platform.git (fetch)
origin  https://github.com/YOUR_USERNAME/job-platform.git (push)
```

## Step 3: Push to GitHub

Rename the branch to main (optional but recommended):

```bash
git branch -M main
```

Push your code:

```bash
git push -u origin main
```

You may be prompted for authentication:
- **If using HTTPS**: Enter your GitHub username and password (or personal access token)
- **If using SSH**: Make sure your SSH key is configured

## Step 4: Verify Upload

Visit your GitHub repository URL to verify:
```
https://github.com/YOUR_USERNAME/job-platform
```

You should see:
- ✅ All 61 files committed
- ✅ Project README.md displayed
- ✅ Proper file structure maintained
- ✅ seed.js and node_modules excluded (via .gitignore)

## Step 5: Add Additional Commits (Optional)

After making changes, you can push updates:

```bash
# Make changes to files...

git add .
git commit -m "Your commit message"
git push origin main
```

## Common Commands

```bash
# Check git status
git status

# View commit history
git log --oneline

# View remotes
git remote -v

# Create a new branch for features
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branches
git merge feature/new-feature
```

## Troubleshooting

### Authentication Issues

**HTTPS Login Prompt:**
```bash
# Store credentials locally
git config --global credential.helper store
git push origin main
# You'll be prompted once, then it's saved
```

**SSH Key Setup:**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub settings
# GitHub → Settings → SSH and GPG keys → New SSH key
# Paste contents of ~/.ssh/id_ed25519.pub

# Test connection
ssh -T git@github.com
```

### Rejected Push

If you get "rejected" errors:

```bash
# Pull latest changes first
git pull origin main

# Then push
git push origin main
```

## What's Excluded

Thanks to `.gitignore`, the following are NOT pushed to GitHub:

- ✅ `node_modules/` directories (will be large)
- ✅ `.next/` build cache
- ✅ `.env` files with sensitive data
- ✅ `seed.js` (database seeding script)
- ✅ Log files
- ✅ IDE settings (.vscode, .idea)
- ✅ OS files (.DS_Store)

## What's Included

Your repository contains:

- 📁 Complete frontend code (Next.js)
- 📁 Complete backend code (Express.js)
- 📄 README.md with full documentation
- 📄 Multiple guide documents
- 📄 Package.json with dependencies
- 📄 Configuration files
- 📄 Source code for all components

## Next Steps

1. **Add collaborators**: Settings → Collaborators
2. **Enable discussions**: Settings → Features
3. **Set up GitHub Pages** (optional): Settings → Pages
4. **Create GitHub Actions** (optional): Actions → New workflow

---

**Repository URL**: `https://github.com/YOUR_USERNAME/job-platform`

**Status**: ✅ Ready for Production

For more GitHub help, visit: https://docs.github.com/en
