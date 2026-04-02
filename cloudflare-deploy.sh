#!/bin/bash

# NEXUS - Cloudflare Pages Quick Deploy Script
# Usage: ./cloudflare-deploy.sh

echo "🚀 NEXUS - Cloudflare Pages Deployment"
echo "======================================="
echo ""

# Check if wrangler is installed
if ! command -v wrangler &> /dev/null; then
    echo "⚠️  Wrangler CLI not found!"
    echo "📦 Installing Wrangler..."
    npm install -g wrangler
fi

# Check if logged in
echo "🔐 Checking Cloudflare login..."
wrangler whoami &> /dev/null

if [ $? -ne 0 ]; then
    echo "🔑 Please login to Cloudflare:"
    wrangler login
fi

# Deploy
echo ""
echo "🚀 Deploying NEXUS to Cloudflare Pages..."
wrangler pages deploy public --project-name=nexus-matrix-client

echo ""
echo "✅ Deployment complete!"
echo "🌐 Your site is live at: https://nexus-matrix-client.pages.dev"
echo ""
echo "💡 Next steps:"
echo "   - Test your deployment"
echo "   - Configure custom domain (optional)"
echo "   - Enable Cloudflare Analytics"
echo ""
