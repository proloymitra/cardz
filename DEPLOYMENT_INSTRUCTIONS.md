# Deployment Instructions for Mobile Memory Game

## Overview
This document provides step-by-step instructions to deploy the Mobile Memory Game to GitHub and Netlify.

## Prerequisites
- GitHub account
- Netlify account (free tier works perfectly)
- Git installed on your local machine

## Part 1: Deploy to GitHub

### Step 1: Create a New Repository on GitHub
1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Repository settings:
   - **Name**: `mobile-memory-game` (or your preferred name)
   - **Description**: "A vibrant card memory game with 50 progressive levels"
   - **Visibility**: Public (or Private, your choice)
   - **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

### Step 2: Download Project Files
1. Download all project files from the Manus interface
2. Extract the files to a local directory on your computer

### Step 3: Push to GitHub
Open a terminal/command prompt in the project directory and run:

```bash
# If not already initialized
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Mobile Memory Game"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note**: Replace `YOUR_USERNAME` with your GitHub username and `REPO_NAME` with your repository name.

## Part 2: Deploy to Netlify

### Option A: Deploy via Netlify UI (Recommended)

#### Step 1: Connect to Netlify
1. Go to [Netlify](https://www.netlify.com) and log in
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your GitHub account
5. Select the `mobile-memory-game` repository

#### Step 2: Configure Build Settings
Configure the following settings:
- **Branch to deploy**: `main`
- **Build command**: `pnpm install && pnpm build`
- **Publish directory**: `dist/public`
- **Base directory**: (leave empty)

#### Step 3: Deploy
1. Click "Deploy site"
2. Wait for the build to complete (usually 1-3 minutes)
3. Once deployed, Netlify will provide you with a URL like `https://random-name-123456.netlify.app`

#### Step 4: Custom Domain (Optional)
1. In your Netlify site dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow the instructions to configure your custom domain

### Option B: Deploy via Netlify CLI

#### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### Step 2: Login to Netlify
```bash
netlify login
```

#### Step 3: Initialize and Deploy
```bash
# Navigate to project directory
cd mobile-memory-game

# Build the project
pnpm install
pnpm build

# Deploy to Netlify
netlify deploy --prod --dir=dist/public
```

#### Step 4: Follow Prompts
- Create a new site or link to an existing one
- Confirm the publish directory: `dist/public`
- Netlify will provide you with the deployment URL

## Part 3: Verify Deployment

### Test Your Deployed Game
1. Open the Netlify URL in your browser
2. Test the following features:
   - ✅ Start menu loads correctly
   - ✅ Game starts when clicking "Start Game"
   - ✅ Cards flip and match correctly
   - ✅ Timer counts down
   - ✅ Power-ups work (Reveal, Freeze, Hint)
   - ✅ Level progression works
   - ✅ Game over screen appears when lives run out
   - ✅ Mobile responsiveness (test on phone)

### Mobile Testing
1. Open the URL on your mobile device
2. Test portrait orientation
3. Verify touch controls work smoothly
4. Check that the layout fits the screen properly

## Troubleshooting

### Build Fails on Netlify
**Issue**: Build command fails
**Solution**: 
- Ensure build command is: `pnpm install && pnpm build`
- Check that publish directory is: `dist/public`
- Verify Node.js version in Netlify settings (should be 18.x or higher)

### Game Doesn't Load
**Issue**: White screen or errors
**Solution**:
- Check browser console for errors
- Verify all files were uploaded correctly
- Clear browser cache and reload

### Mobile Layout Issues
**Issue**: Game doesn't fit mobile screen
**Solution**:
- The game is already optimized for mobile
- Try different mobile browsers (Chrome, Safari)
- Check viewport settings in browser

## Configuration Files

### netlify.toml (Optional)
You can add this file to the root directory for automatic Netlify configuration:

```toml
[build]
  command = "pnpm install && pnpm build"
  publish = "dist/public"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Environment Variables
This project doesn't require any environment variables for basic deployment. All game logic runs client-side.

## Continuous Deployment
Once connected to GitHub, Netlify will automatically:
- Deploy when you push to the main branch
- Create preview deployments for pull requests
- Provide deployment notifications

## Support
- **GitHub Issues**: Create issues in your repository
- **Netlify Documentation**: https://docs.netlify.com
- **Game Features**: All features are documented in the code

## Game Features Included
✅ 50 progressive levels
✅ Timer-based life system
✅ Three power-ups (Reveal, Freeze Time, Hint)
✅ Mobile-optimized portrait orientation
✅ Vibrant animations and colors
✅ Responsive design for all screen sizes
✅ Score tracking
✅ Level completion announcements
✅ Game over and restart options

Enjoy your deployed Mobile Memory Game! 🎮
