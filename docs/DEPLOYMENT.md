# 🚀 DEPLOYMENT GUIDE

## Quick Deploy to Netlify (5 minutes)

### Step 1: GitHub Setup

```bash
# Create new repository on GitHub
# Name it: nexus-chat

# Then on your computer:
cd nexus-project
git init
git add .
git commit -m "Initial commit - NEXUS FluffyChat"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nexus-chat.git
git push -u origin main
```

### Step 2: Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login (use GitHub)
3. Click "Add new site" → "Import an existing project"
4. Choose "GitHub"
5. Select your `nexus-chat` repository
6. Configure:
   - **Build command**: Leave empty
   - **Publish directory**: `public`
7. Click "Deploy site"

### Step 3: Configure Auto-Deploy

1. Go to GitHub repo → Settings → Secrets → Actions
2. Add two secrets:

   **NETLIFY_AUTH_TOKEN**:
   - Go to Netlify → User settings → Applications
   - Create new Personal access token
   - Copy token
   - Paste in GitHub secret

   **NETLIFY_SITE_ID**:
   - Go to your Netlify site → Site settings → General
   - Copy "Site ID" (e.g., `abc123def-456...`)
   - Paste in GitHub secret

3. Done! Now every push to `main` auto-deploys!

### Step 4: Custom Domain (Optional)

In Netlify:
1. Site settings → Domain management
2. Add custom domain
3. Follow DNS instructions

## Alternative Deployment Options

### Vercel

```bash
npm i -g vercel
cd nexus-project
vercel
```

### GitHub Pages

```bash
# Add to .github/workflows/pages.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
```

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Choose 'public' as directory
firebase deploy
```

### Your Own Server

```bash
# Upload public/ folder to server
rsync -avz public/ user@your-server.com:/var/www/nexus/

# Configure nginx:
server {
    listen 80;
    server_name nexus.your-domain.com;
    root /var/www/nexus;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Environment Variables

If you need custom config, add to Netlify:

Site settings → Environment variables → Add variable

```
MATRIX_HOMESERVER=https://your-server.com
APP_NAME=NEXUS
```

## Testing Before Deploy

```bash
# Local test
cd nexus-project
python3 -m http.server 8000

# Open http://localhost:8000
# Test all features
```

## Monitoring

### Netlify Analytics
- Site → Analytics
- See visitors, page views, etc.

### Error Tracking
- Check Netlify deploy logs
- Browser console (F12) for client errors

## Updating

```bash
# Make changes
git add .
git commit -m "Update: your changes"
git push

# Auto-deploys via GitHub Actions!
```

## Rollback

In Netlify:
1. Deploys tab
2. Find previous deploy
3. Click "Publish deploy"

## Troubleshooting

### Deploy fails
- Check netlify.toml syntax
- Verify public/ folder exists
- Check GitHub Actions logs

### Site doesn't load
- Check `_redirects` file
- Verify index.html in public/
- Check browser console

### Auto-deploy not working
- Verify GitHub secrets
- Check Actions tab for errors
- Re-add secrets if needed

## Production Checklist

- [ ] Update README.md with your GitHub username
- [ ] Add custom domain
- [ ] Set up analytics
- [ ] Test on mobile
- [ ] Test all features
- [ ] Enable HTTPS (auto on Netlify)
- [ ] Add meta tags for SEO
- [ ] Test offline mode
- [ ] Configure CSP headers

## 🎉 Done!

Your NEXUS instance is live!

Share your URL:
`https://YOUR-SITE.netlify.app`
