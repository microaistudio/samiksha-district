#!/bin/bash
# Samiksha Dashboard POC - Deployment Script
# Domain: poc5.osipl.dev | Port: 9010

set -e

PROJECT_DIR="/home/subhash.thakur.india/Projects/Samiksha-Dashboard"
DOMAIN="poc5.osipl.dev"
NGINX_CONF="/etc/nginx/sites-available/poc5.osipl.dev"

echo "🚀 Deploying Samiksha Dashboard to $DOMAIN:9010"
echo "================================================"

# Step 1: Build Frontend
echo ""
echo "📦 Building frontend..."
cd "$PROJECT_DIR/frontend"
npm run build

# Step 2: Setup Python virtual environment
echo ""
echo "🐍 Setting up Python environment..."
cd "$PROJECT_DIR/backend"
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt -q

# Step 3: Copy Nginx config
echo ""
echo "🔧 Configuring Nginx..."
sudo cp "$PROJECT_DIR/nginx/poc5.osipl.dev.conf" "$NGINX_CONF"
sudo ln -sf "$NGINX_CONF" /etc/nginx/sites-enabled/

# Step 4: Obtain Let's Encrypt certificate (if not exists)
echo ""
if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    echo "🔐 Obtaining Let's Encrypt certificate..."
    sudo certbot certonly --nginx -d $DOMAIN --non-interactive --agree-tos -m admin@osipl.dev
else
    echo "🔐 SSL certificate already exists"
fi

# Step 5: Test Nginx config
echo ""
echo "✅ Testing Nginx configuration..."
sudo nginx -t

# Step 6: Reload Nginx
echo ""
echo "🔄 Reloading Nginx..."
sudo systemctl reload nginx

# Step 7: Start/Restart Backend with PM2 (or systemd)
echo ""
echo "🖥️  Starting backend service..."
cd "$PROJECT_DIR/backend"
source venv/bin/activate

# Using PM2
if command -v pm2 &> /dev/null; then
    pm2 delete samiksha-backend 2>/dev/null || true
    pm2 start "uvicorn app.main:app --host 127.0.0.1 --port 8000" --name samiksha-backend
    pm2 save
else
    echo "⚠️  PM2 not installed. Starting directly..."
    echo "   Run: uvicorn app.main:app --host 127.0.0.1 --port 8000"
fi

echo ""
echo "================================================"
echo "✅ Deployment complete!"
echo ""
echo "🌐 Dashboard URL: https://$DOMAIN:9010"
echo "📡 API Docs: https://$DOMAIN:9010/api/docs"
echo ""
echo "🔑 Demo credentials:"
echo "   dc_bilaspur / samiksha2026"
echo "   viewer / samiksha2026"
echo "================================================"
