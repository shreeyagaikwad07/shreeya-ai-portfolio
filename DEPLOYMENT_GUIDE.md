# 🚀 Deployment Guide: Shreeya AI Portfolio

This guide will walk you through deploying your AI-powered portfolio to **Cloudflare Pages** (free tier) with automatic GitHub integration.

## 📋 Prerequisites

- [x] GitHub account
- [x] Cloudflare account (free)
- [x] GitHub Personal Access Token

---

## 🔧 Step 1: Setup GitHub Token

### 1.1 Get Your GitHub Token
1. Go to [GitHub Settings > Personal Access Tokens](https://github.com/settings/tokens)
2. Click **"Generate new token (classic)"**
3. Give it a name: `Shreeya Portfolio Deployment`
4. Set expiration: **No expiration** (or your preferred duration)
5. Select scopes:
   - ✅ **repo** (Full control of private repositories)
6. Click **"Generate token"**
7. **Copy the token immediately** (you won't see it again!)

### 1.2 Add Token to .env File
1. Open the `.env` file in your project
2. Replace `your_github_token_here` with your actual token:
   ```env
   GITHUB_TOKEN=ghp_your_actual_token_here
   ```
3. Save the file

---

## 🔨 Step 2: Create GitHub Repository & Push Code

### 2.1 Create Repository
```bash
npm run create-repo
```

This will:
- Create a new GitHub repository called `shreeya-ai-portfolio`
- Initialize git in your local folder
- Add the remote origin

### 2.2 Push to GitHub
```bash
npm run push-to-main
```

This will:
- Add all files to git
- Create a professional commit message
- Push everything to the main branch

---

## ☁️ Step 3: Deploy to Cloudflare Pages

### 3.1 Access Cloudflare Dashboard
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/)
2. Sign in to your account (create free account if needed)

### 3.2 Create Pages Project
1. In the sidebar, click **"Pages"**
2. Click **"Create a project"**
3. Select **"Connect to Git"**

### 3.3 Connect GitHub Repository
1. Click **"Connect GitHub"** (if not already connected)
2. Authorize Cloudflare to access your GitHub account
3. Select your **"shreeya-ai-portfolio"** repository
4. Click **"Begin setup"**

### 3.4 Configure Build Settings
Use these **exact settings**:

| Setting | Value |
|---------|-------|
| **Project name** | `shreeya-ai-portfolio` (or your preferred name) |
| **Production branch** | `main` |
| **Framework preset** | `Next.js (Static Exports)` |
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Root directory** | *(leave empty)* |

### 3.5 Environment Variables (if needed)
- For this project, **no environment variables** are required for production
- Click **"Save and Deploy"**

---

## 🎉 Step 4: Deployment Complete!

### 4.1 Wait for Build
- Cloudflare will build your site (usually takes 2-5 minutes)
- You can watch the build logs in real-time
- First deployment might take a bit longer

### 4.2 Get Your Live URL
Once deployed, you'll get a free Cloudflare Pages URL like:
```
https://shreeya-ai-portfolio.pages.dev
```

### 4.3 Custom Domain (Optional)
If you want a custom domain later:
1. Go to your Pages project settings
2. Click **"Custom domains"**
3. Add your domain and follow DNS instructions

---

## 🔄 Step 5: Automatic Deployments

### 5.1 How It Works
- Every time you push to the `main` branch on GitHub
- Cloudflare Pages automatically rebuilds and deploys your site
- **Zero configuration needed!**

### 5.2 Making Updates
To update your site:
1. Make changes to your code
2. Run: `npm run push-to-main`
3. Your site will automatically update in 2-5 minutes!

---

## 🛠️ Troubleshooting

### Build Fails?
**Common issues:**

1. **Node version**: Cloudflare uses Node 18 by default
   - Add environment variable: `NODE_VERSION = 18`

2. **Build command issues**: 
   - Make sure build command is: `npm run build`
   - Output directory should be: `out`

3. **Dependencies issues**:
   - Check if all packages are properly installed
   - Try deleting `node_modules` and `package-lock.json`, then `npm install`

### Site Not Loading?
1. Check build logs in Cloudflare Pages dashboard
2. Verify the `out` directory is being created during build
3. Check if any console errors in browser developer tools

### Need Help?
1. Check the Cloudflare Pages [documentation](https://developers.cloudflare.com/pages/)
2. GitHub repository: Check Actions/Issues for build status
3. Cloudflare Community [forum](https://community.cloudflare.com/)

---

## 🎯 Performance Benefits

Your site will be automatically optimized with:
- ⚡ **Global CDN** - Fast loading worldwide
- 🔒 **Free SSL** - Automatic HTTPS
- 📊 **Analytics** - Built-in traffic insights  
- 🚀 **Edge Computing** - Ultra-fast response times
- 💰 **Free Tier** - No cost for personal projects

---

## 📝 Summary

1. ✅ Get GitHub token → Add to `.env`
2. ✅ Run `npm run create-repo` 
3. ✅ Run `npm run push-to-main`
4. ✅ Connect to Cloudflare Pages
5. ✅ Configure build settings
6. ✅ Deploy and enjoy your live site!

**Your professional AI portfolio will be live in under 10 minutes!** 🎉