# 🚀 QUICKSTART - NEXUS Ultimate

## 3 Wege zum Loslegen

### 🏃 Schnellster Weg (30 Sekunden)

```bash
# 1. Entpacke ZIP
unzip nexus-final-ultimate.zip
cd nexus-final-ultimate

# 2. Öffne im Browser
cd public
python3 -m http.server 8000

# 3. Fertig!
open http://localhost:8000
```

### ☁️ Deployment (5 Minuten)

#### Netlify (Empfohlen - Gratis!)

```bash
# 1. GitHub Repo erstellen
git init
git add .
git commit -m "🚀 NEXUS Ultimate"
git remote add origin https://github.com/DEIN-USERNAME/nexus-chat.git
git push -u origin main

# 2. Netlify verbinden
# - Gehe zu netlify.com
# - "New site from Git"
# - Wähle dein Repo
# - Build command: (leer lassen)
# - Publish directory: public
# - Deploy!

# 3. Done! URL: https://DEIN-SITE.netlify.app
```

#### One-Click Deploy
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### ⚡ Vercel

```bash
npm i -g vercel
vercel
```

## 🎨 Themes Umschalten

### Orange Theme aktivieren

**Im Browser:**
1. App öffnen
2. Settings (⚙️) → "Ändere Deinen Style"
3. Orange-Farbe wählen
4. Fertig!

**Im Code:**
```css
/* In public/index.html */
:root {
  --primary: #FF9800;      /* Orange */
  --primary-light: #FFB74D;
  --primary-dark: #F57C00;
}
```

### Grün → Orange (schnell)

```bash
# Suche in index.html:
#00C853

# Ersetze mit:
#FF9800
```

## 📱 Als App installieren

### Android
1. App in Chrome öffnen
2. Menü (⋮) → "Zum Startbildschirm hinzufügen"
3. Fertig!

### iOS
1. App in Safari öffnen
2. Teilen → "Zum Home-Bildschirm"
3. Fertig!

### Desktop
1. App in Chrome öffnen
2. Adressleiste → Install-Icon
3. Fertig!

## 🧪 Erste Schritte

### 1. Login
```
Homeserver: https://matrix.org
Username: @deinname:matrix.org
Password: ••••••••
```

### 2. Testaccount
Erstelle einen auf https://app.element.io

### 3. Features testen

#### Sprachnachricht senden
1. Chat öffnen
2. 🎤 Button drücken
3. Sprechen
4. ⬆️ zum Senden

#### GIF senden
1. Chat öffnen
2. 🎬 Button drücken
3. GIF suchen
4. Klicken zum Senden

#### Umfrage erstellen
1. Chat öffnen
2. 🗳️ Button drücken
3. Frage + Optionen eingeben
4. "Umfrage erstellen"

## 🔧 Anpassungen

### Farbe ändern
```css
/* Suche: */
--primary: #00C853;

/* Ändere zu deiner Lieblingsfarbe: */
--primary: #YOUR-COLOR;
```

### Wallpaper hinzufügen
1. Bild zu `public/assets/wallpapers/` hinzufügen
2. In Settings → Hintergrund auswählen

### Sounds hinzufügen
1. Sound zu `public/assets/sounds/` hinzufügen
2. In Settings → Benachrichtigungen auswählen

## 🐛 Probleme?

### App lädt nicht
→ Checke Browser-Console (F12)

### Videos spielen nicht
→ Nutze Chrome/Safari, MP4 Format

### Mikrofon geht nicht
→ Erlaube Mikrofon-Zugriff in Browser-Einstellungen

### GIFs laden nicht
→ Internet-Verbindung checken

## 📖 Mehr Infos

- **Features**: Siehe [FEATURES.md](FEATURES.md)
- **Deployment**: Siehe [DEPLOYMENT.md](DEPLOYMENT.md)
- **README**: Siehe [README.md](README.md)

## 💡 Tipps

### Performance
- Cache leeren bei Problemen: Strg+Shift+R
- Service Worker deaktivieren wenn nötig

### Entwicklung
- Änderungen an `index.html`
- Browser neu laden (F5)
- Fertig!

### Production
- Push zu GitHub
- Netlify deployed automatisch
- URL teilen!

---

**Los geht's!** 🚀💚🧡

Bei Fragen: Siehe [README.md](README.md) oder erstelle ein Issue auf GitHub!
