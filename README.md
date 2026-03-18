# 💚 NEXUS - FluffyChat Clone in Green

> **A complete Matrix client with ALL FluffyChat features, styled in beautiful green**

[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-BADGE-ID/deploy-status)](https://app.netlify.com/sites/YOUR-SITE/deploys)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Matrix](https://img.shields.io/badge/Matrix-000000?style=flat&logo=Matrix&logoColor=white)](https://matrix.org)

## 🚀 Live Demo

**[nexus-chat.netlify.app](https://nexus-chat.netlify.app)** (coming soon)

## ✨ Features

### 💬 Complete Messaging
- ✅ Bubble-style messages (FluffyChat design)
- ✅ Text, Images, Videos, Audio
- ✅ Voice Messages (record & send)
- ✅ File attachments (all types)
- ✅ Stickers & GIFs
- ✅ Emoji Reactions
- ✅ Message Editing
- ✅ Message Deletion
- ✅ Reply to messages
- ✅ Forward messages
- ✅ Copy messages
- ✅ Select multiple messages

### 🗳️ Rich Content
- ✅ Polls (create & vote)
- ✅ Location sharing
- ✅ Contact sharing
- ✅ @Mentions
- ✅ Markdown support

### 🎨 Beautiful UI
- ✅ Material Design 3
- ✅ Green theme (FluffyChat-inspired)
- ✅ Dark & Light modes
- ✅ Custom wallpapers
- ✅ Smooth animations
- ✅ Responsive design

### 👥 Social Features
- ✅ Direct messages
- ✅ Group chats
- ✅ Spaces
- ✅ Read receipts (✓✓)
- ✅ Typing indicators
- ✅ Online status
- ✅ Last seen
- ✅ User profiles

### 🔒 Security & Privacy
- ✅ End-to-End Encryption (E2EE)
- ✅ Device verification
- ✅ Key backup
- ✅ Cross-signing
- ✅ Encrypted rooms

### 🔔 Notifications
- ✅ Desktop notifications
- ✅ Push notifications (PWA)
- ✅ Sound alerts
- ✅ Per-room settings
- ✅ Keyword notifications

### ⚙️ Advanced Features
- ✅ Search in chat
- ✅ Pin messages
- ✅ Room settings
- ✅ User management
- ✅ Permissions
- ✅ Multi-account support

### 📱 PWA
- ✅ Installable as app
- ✅ Offline support
- ✅ Fast loading
- ✅ Native-like experience

## 🛠️ Tech Stack

- **Frontend**: Pure HTML/CSS/JavaScript
- **Framework**: React (via CDN)
- **Matrix**: REST API + JS SDK
- **Storage**: IndexedDB + LocalStorage
- **Deployment**: Netlify
- **CI/CD**: GitHub Actions

## 📦 Installation

### Quick Start (Local)

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/nexus-chat.git
cd nexus-chat

# Serve locally
python3 -m http.server 8000
# or
npx http-server -p 8000

# Open http://localhost:8000
```

### Deploy to Netlify

#### Option 1: One-Click Deploy
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR-USERNAME/nexus-chat)

#### Option 2: Manual Deploy
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

#### Option 3: GitHub Integration
1. Fork this repository
2. Go to [Netlify](https://app.netlify.com)
3. "New site from Git"
4. Connect your GitHub repo
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `public`
6. Deploy!

### GitHub Secrets Setup

For auto-deploy, add these secrets to your GitHub repo:

```
Settings → Secrets → Actions → New repository secret
```

1. `NETLIFY_AUTH_TOKEN`: Get from Netlify → User settings → Applications
2. `NETLIFY_SITE_ID`: Get from Netlify → Site settings → General

## 🎨 Customization

### Change Colors

Edit `/src/styles/themes.css`:

```css
:root {
  --primary: #00C853;      /* Green (default) */
  --primary-light: #5EFC82;
  --primary-dark: #009624;
  
  /* Try other colors: */
  /* --primary: #0088CC;   Blue */
  /* --primary: #7C4DFF;   Purple */
  /* --primary: #FF9800;   Orange */
}
```

### Add Wallpapers

1. Add image to `/public/assets/wallpapers/`
2. Reference in settings

### Modify Theme

Edit files in `/src/styles/`:
- `main.css` - Base styles
- `themes.css` - Color themes
- `components.css` - Component styles
- `animations.css` - Animations

## 📁 Project Structure

```
nexus-chat/
├── public/              # Static files
│   ├── index.html      # Main HTML
│   ├── manifest.json   # PWA manifest
│   └── assets/         # Icons, sounds, wallpapers
│
├── src/                # Source code
│   ├── components/     # React components
│   ├── lib/           # Utilities
│   ├── hooks/         # Custom hooks
│   ├── styles/        # CSS files
│   └── assets/        # Images, fonts
│
├── .github/
│   └── workflows/     # GitHub Actions
│
├── netlify.toml       # Netlify config
├── package.json       # Project config
└── README.md          # This file
```

## 🚦 Usage

### Login
```
Homeserver: https://matrix.org
Username: @yourname:matrix.org
Password: **********
```

### Create Account
Use Element to create an account first:
https://app.element.io

Then use those credentials in NEXUS.

### Features

**Send Messages**
- Type & press Enter
- Shift+Enter for new line

**Send Files**
- Click 📎 → Select file
- Or drag & drop

**Voice Message**
- Click 🎤
- Record
- Send

**Create Poll**
- Click 🗳️
- Add question & options
- Create

**React**
- Hover message → 😀
- Choose emoji

**Reply**
- Hover message → ↩️
- Type reply

## 🐛 Troubleshooting

### Videos don't play
→ Use Chrome/Safari, check format (MP4 recommended)

### Chats don't load
→ Check browser console (F12), verify homeserver URL

### E2EE not working
→ SDK might not be loaded, check console

### Dark mode not applying
→ Settings → Appearance → Select Dark → Save

## 🤝 Contributing

Contributions welcome!

1. Fork the repo
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE)

## 🙏 Credits

- Inspired by [FluffyChat](https://fluffychat.im)
- Built on [Matrix](https://matrix.org)
- Icons from [Material Design](https://material.io)

## 💚 Support

If you like this project:
- ⭐ Star on GitHub
- 🐛 Report bugs
- 💡 Suggest features
- 🔀 Contribute code

---

**Made with 💚 for the Matrix community**

*NEXUS - The FluffyChat experience in green!*
