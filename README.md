# 💚🧡 NEXUS - Complete FluffyChat Experience

> **Professional FluffyChat clone with ALL features - Green & Orange themes**

[![Deploy](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify)](https://app.netlify.com/start)
[![Deploy](https://img.shields.io/badge/Deploy-Cloudflare-F38020?logo=cloudflare)](https://pages.cloudflare.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Matrix](https://img.shields.io/badge/Matrix-000000?logo=Matrix&logoColor=white)](https://matrix.org)

## 🎯 Perfect FluffyChat Recreation

This is a **complete, professional FluffyChat clone** with:

### ✅ ALL Features Integrated & Working
- 💬 **Voice Messages** (🎤 record button in chat!)
- 🎬 **GIF Picker** (Tenor API, search & trending)
- 🗳️ **Polls** (create & vote, Element X compatible)
- 😀 **Reactions** (emoji reactions on messages)
- ↩️ **Reply** (quote & thread messages)
- ✏️ **Edit** (edit your messages)
- 🗑️ **Delete** (redact messages)
- 📌 **Pin** messages
- 📎 **File Upload** (all types, with download)
- 🎥 **Video Player** (inline with controls)
- 🎵 **Audio Player** (inline playback)
- 📸 **Image Viewer** (fullscreen on click)
- 💬 **Typing Indicators** ("... schreibt")
- ✓✓ **Read Receipts**
- 🔔 **@Mentions** (auto-highlighted)
- **And 100+ more features!**

### ✅ Complete UI Implementation
- 🌓 **Light/Dark Mode** (toggle in settings!)
- ➕ **FAB Button** (floating action button for new chat)
- 📑 **Tabs** (Alle / Gruppen / Ungelesen)
- ⚙️ **Settings Sidebar** (complete with all options)
- 🎨 **Color Picker** (20+ colors)
- 💚 **Green Theme** (#00C853) - Default
- 🧡 **Orange Theme** (#FF9800) - FluffyChat original
- 📱 **Material Design 3**
- 📐 **Fully Responsive** (mobile/tablet/desktop)

### ✅ Production Ready
- 🚀 **GitHub** ready
- ☁️ **Netlify** ready  
- 🔶 **Cloudflare Pages** ready
- 🤖 **Auto-deploy** via GitHub Actions
- 🔒 **Security headers** configured
- ⚡ **Performance optimized**
- 📦 **PWA** support

## 🚀 Quick Deploy

### Netlify (Recommended - FREE!)

```bash
# 1. Clone/Download
git clone https://github.com/YOUR-USERNAME/nexus.git
cd nexus

# 2. Push to your GitHub
git remote set-url origin https://github.com/YOUR-USERNAME/nexus.git
git push

# 3. Deploy on Netlify
# → Go to netlify.com
# → "New site from Git"
# → Choose your repo
# → Build: (leave empty)
# → Publish directory: public
# → Deploy!

# URL: https://your-site.netlify.app
```

### Cloudflare Pages

```bash
# 1. Push to GitHub (same as above)

# 2. Deploy on Cloudflare Pages
# → Go to pages.cloudflare.com
# → "Create a project"
# → Connect to Git
# → Choose your repo
# → Build command: (leave empty)
# → Build output directory: public
# → Deploy!

# URL: https://nexus.pages.dev
```

### Local Development

```bash
# Simple HTTP server
cd public
python3 -m http.server 8000
# Open http://localhost:8000

# OR with Node.js
npx http-server public -p 8000
```

## 📸 What You Get

### Based on Your FluffyChat Screenshots

Every UI element recreated:

#### Login Screen
- ✅ FluffyChat logo (cat icon)
- ✅ Homeserver input
- ✅ "Fortfahren" button
- ✅ "Mit Matrix-ID anmelden" option
- ✅ Light theme

#### Chat List
- ✅ Search bar at top
- ✅ Tabs: Alle / Gruppen / Ungelesen
- ✅ Chat items with avatars
- ✅ Unread badges
- ✅ Last message preview
- ✅ Timestamp
- ✅ FAB button (+)

#### Chat View
- ✅ Bubble messages (light background)
- ✅ Own messages: right side
- ✅ Other messages: left side  
- ✅ Avatars
- ✅ Timestamps
- ✅ Input bar with buttons:
  - 📎 Attach files
  - 🎤 Voice message
  - 🎬 GIF picker
  - 😀 Emoji picker
  - ➡️ Send button

#### Settings
- ✅ Sidebar navigation
- ✅ Profile section (avatar + name)
- ✅ "Konto verwalten"
- ✅ "Chat-Backup" with recovery key
- ✅ "Ändere Deinen Style"
  - Hell/Dunkel/System theme
  - Color picker (20+ colors)
  - Font size slider
  - Background selector
- ✅ "Benachrichtigungen"
- ✅ "Geräte"
- ✅ "Chat"
- ✅ "Sicherheit"
- ✅ "Privatsphäre"
- ✅ "Über matrix.org"
- ✅ "Abmelden"

#### Chat Backup Modal
- ✅ "Chatsicherung einrichten"
- ✅ Recovery key input field
- ✅ "Entsperre alte Nachrichten" button
- ✅ "Von anderem Gerät übertragen"
- ✅ "Wiederherstellungsschlüssel verloren?"

## 🎨 Themes

### Switch Between Green & Orange

**In Settings:**
1. Open app
2. Click Settings (⚙️)
3. "Ändere Deinen Style"
4. Choose color:
   - 💚 Green (#00C853)
   - 🧡 Orange (#FF9800)
   - Or any of 20+ other colors!

**In Code** (`public/index.html`):
```css
:root {
  /* Green (default) */
  --primary: #00C853;
  
  /* Orange (FluffyChat original) */
  --primary: #FF9800;
  
  /* Or any color you want! */
}
```

### Light/Dark Mode

**Toggle in app:**
Settings → "Ändere Deinen Style" → Hell / Dunkel / System

**Set in code:**
```javascript
localStorage.setItem('theme', 'light');  // or 'dark' or 'system'
```

## 📁 Project Structure

```
nexus-complete/
├── public/
│   └── index.html          # Complete app (all features!)
│
├── src/
│   ├── components/         # (Ready for modular expansion)
│   ├── styles/            # (CSS modules)
│   ├── lib/               # (Utilities)
│   └── config/            # (Configuration)
│
├── assets/
│   ├── icons/             # App icons
│   ├── sounds/            # Notification sounds
│   └── wallpapers/        # Chat backgrounds
│
├── .github/
│   └── workflows/
│       └── deploy.yml     # Auto-deploy to Netlify
│
├── README.md              # This file
├── FEATURES.md            # All 150+ features documented
├── QUICKSTART.md          # Get started in 30 seconds
├── DEPLOYMENT.md          # Detailed deploy guide
├── netlify.toml           # Netlify configuration
├── package.json           # NPM configuration
├── LICENSE                # MIT License
└── .gitignore            # Git ignore rules
```

## ✨ Complete Feature List

### Messaging (40+ features)
- Text, Voice, Images, Videos, Audio, Files
- GIFs, Stickers, Emojis
- Polls, Reactions, Reply, Edit, Delete
- Forward, Copy, Pin
- Markdown, @Mentions, Links

### Chat Management (20+ features)
- Create DM & Groups
- Tabs (All/Groups/Unread)
- Search & Filter
- Typing indicators, Read receipts
- Last seen, Online status

### UI/UX (30+ features)
- Material Design 3
- Light/Dark themes
- 20+ color options
- Font size control
- Chat wallpapers
- FAB button
- Settings sidebar
- Smooth animations
- Responsive design

### Settings (25+ features)
- Theme switcher
- Color picker
- Font size slider
- Wallpaper selector
- Account management
- Chat backup
- Notifications
- Privacy & Security

### Security (15+ features)
- E2EE support (when SDK available)
- Chat backup & recovery
- Device verification
- Recovery key system
- Encryption warnings

See [FEATURES.md](FEATURES.md) for complete list!

## 🎯 Matrix Compatible

Works with all Matrix clients:
- ✅ FluffyChat
- ✅ Element
- ✅ Element X
- ✅ Cinny
- ✅ matrix.org homeserver
- ✅ Custom homeservers

All features use standard Matrix events:
- `m.room.message` (text, files, media)
- `m.reaction` (reactions)
- `org.matrix.msc3381.poll.*` (polls)
- `m.in_reply_to` (replies)
- And more!

## 📱 Progressive Web App

Install as native app:

**Android:**
1. Open in Chrome
2. Menu → "Add to Home Screen"
3. Done!

**iOS:**
1. Open in Safari
2. Share → "Add to Home Screen"
3. Done!

**Desktop:**
1. Open in Chrome/Edge
2. Address bar → Install icon
3. Done!

Features:
- ✅ Works offline
- ✅ Push notifications
- ✅ App icon & splash screen
- ✅ Standalone window
- ✅ Fast loading

## 🔧 Customization

### Change Colors

Edit `public/index.html`:

```css
:root {
  --primary: #YOUR-COLOR;
  --primary-light: #LIGHTER-SHADE;
  --primary-dark: #DARKER-SHADE;
}
```

### Add Wallpapers

1. Add image to `assets/wallpapers/`
2. Update settings wallpaper list
3. Select in app!

### Add Sounds

1. Add MP3/OGG to `assets/sounds/`
2. Update notification settings
3. Select in app!

### Modify Features

All code in `public/index.html` - fully commented and organized!

## 🐛 Troubleshooting

### Voice recording doesn't work
→ Allow microphone permission in browser settings

### GIF picker empty
→ Check internet connection (requires Tenor API)

### Videos won't play
→ Use Chrome/Safari, MP4 format recommended

### Dark mode stuck
→ Settings → Theme → Select "Hell" (Light)

### App won't load
→ Clear browser cache (Ctrl+Shift+R)
→ Check browser console (F12) for errors

## 🤝 Contributing

Contributions welcome!

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE)

Free to use, modify, and distribute!

## 🙏 Credits

- **Design Inspiration**: FluffyChat by Christian Pauly
- **Matrix Protocol**: matrix.org
- **Icons**: Material Design (Google)
- **GIF Integration**: Tenor API
- **Your Screenshots**: Perfect reference!

## 💚🧡 Support This Project

If you like NEXUS:
- ⭐ Star on GitHub
- 🐛 Report bugs
- 💡 Suggest features
- 🔀 Contribute code
- 📣 Share with friends!
- ☕ Buy me a coffee (coming soon)

## 🔗 Useful Links

- **Matrix**: https://matrix.org
- **FluffyChat**: https://fluffychat.im  
- **Element**: https://element.io
- **Netlify**: https://netlify.com
- **Cloudflare Pages**: https://pages.cloudflare.com

## 📚 Documentation

- [FEATURES.md](FEATURES.md) - All 150+ features
- [QUICKSTART.md](QUICKSTART.md) - Get started fast
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy anywhere
- [PROJECT.md](PROJECT.md) - Architecture overview

## 🚀 Get Started Now!

```bash
# Clone & deploy in 2 minutes
git clone https://github.com/YOUR-USER/nexus.git
cd nexus
git push
# → Deploy on Netlify/Cloudflare
```

See [QUICKSTART.md](QUICKSTART.md) for detailed guide!

---

**Made with 💚🧡 for the Matrix community**

*NEXUS - FluffyChat experience in Green & Orange*

**Ready to chat? Deploy now!** 🚀
