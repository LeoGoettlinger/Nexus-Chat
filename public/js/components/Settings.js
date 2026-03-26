// ════════════════════════════════════════════════════════════════
// Settings Component - Complete FluffyChat Style
// With Light/Dark Switch + Green/Orange Color Picker
// ════════════════════════════════════════════════════════════════

function Settings({ 
  theme, 
  setTheme, 
  primaryColor, 
  setPrimaryColor,
  fontSize,
  setFontSize,
  colors,
  onClose,
  displayName,
  userId,
  client
}) {
  const [activeTab, setActiveTab] = useState('style');
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);
  
  // ─── Theme Toggle (Hell/Dunkel/System) ───
  function ThemeToggle() {
    return (
      <div className="theme-selector">
        <button
          className={theme === 'light' ? 'active' : ''}
          onClick={() => setTheme('light')}
        >
          ☀️ Hell
        </button>
        <button
          className={theme === 'dark' ? 'active' : ''}
          onClick={() => setTheme('dark')}
        >
          🌙 Dunkel
        </button>
        <button
          className={theme === 'system' ? 'active' : ''}
          onClick={() => {
            setTheme('system');
            // Apply system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
          }}
        >
          💻 System
        </button>
      </div>
    );
  }
  
  // ─── Color Picker (Grün/Orange + mehr) ───
  function ColorPicker() {
    return (
      <div className="color-picker">
        <div className="color-picker-title">Farbdesign einstellen:</div>
        <div className="color-picker-grid">
          {Object.entries(colors).map(([key, color]) => (
            <button
              key={key}
              className={`color-picker-swatch ${primaryColor === key ? 'active' : ''}`}
              style={{ background: color.primary }}
              onClick={() => setPrimaryColor(key)}
              title={color.name}
            />
          ))}
        </div>
        
        {/* Show active color name */}
        <div style={{
          marginTop: '16px',
          textAlign: 'center',
          fontSize: '14px',
          color: 'var(--text-secondary)'
        }}>
          Ausgewählt: <strong style={{color: 'var(--primary)'}}>
            {colors[primaryColor]?.name || 'Grün'}
          </strong>
        </div>
      </div>
    );
  }
  
  // ─── Font Size Slider ───
  function FontSizeSlider() {
    return (
      <div style={{margin: '24px 0'}}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px'
        }}>
          <label style={{fontSize: '14px', fontWeight: '500'}}>
            Schriftgröße
          </label>
          <span style={{
            fontSize: '14px',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)'
          }}>
            × {(fontSize / 16).toFixed(1)}
          </span>
        </div>
        <input
          type="range"
          min="12"
          max="24"
          value={fontSize}
          onChange={(e) => setFontSize(parseInt(e.target.value))}
          style={{
            width: '100%',
            accentColor: 'var(--primary)'
          }}
        />
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '8px',
          fontSize: '12px',
          color: 'var(--text-secondary)'
        }}>
          <span>Klein</span>
          <span>Normal</span>
          <span>Groß</span>
        </div>
      </div>
    );
  }
  
  // ─── Preview Messages ───
  function MessagePreview() {
    return (
      <div style={{margin: '24px 0'}}>
        <div style={{
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '12px'
        }}>
          Nachrichten:
        </div>
        
        <div style={{
          background: 'var(--bg-primary)',
          borderRadius: '12px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          {/* Other message */}
          <div style={{alignSelf: 'flex-start', maxWidth: '70%'}}>
            <div style={{
              padding: '8px 12px',
              borderRadius: '12px',
              background: 'var(--bubble-other)',
              fontSize: '14px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: '12px'
            }}>
              Du bist dem Chat beigetreten
            </div>
          </div>
          
          {/* Own message */}
          <div style={{alignSelf: 'flex-end', maxWidth: '70%'}}>
            <div style={{
              padding: '8px 12px',
              borderRadius: '12px',
              background: 'var(--bubble-own)',
              fontSize: '14px',
              boxShadow: 'var(--bubble-shadow)'
            }}>
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor
            </div>
          </div>
          
          {/* Other message */}
          <div style={{alignSelf: 'flex-start', maxWidth: '70%'}}>
            <div style={{
              padding: '8px 12px',
              borderRadius: '12px',
              background: 'var(--bubble-other)',
              fontSize: '14px',
              boxShadow: 'var(--bubble-shadow)'
            }}>
              Lorem ipsum dolor sit amet
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // ─── Wallpaper Selector ───
  function WallpaperSelector() {
    return (
      <div style={{margin: '24px 0'}}>
        <button
          className="btn-secondary"
          style={{width: '100%', padding: '12px', borderRadius: '24px'}}
          onClick={() => alert('Hintergrund ändern...')}
        >
          🎨 Hintergrund ändern
        </button>
      </div>
    );
  }
  
  // ─── Render ───
  return (
    <div className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-profile">
          <div className="avatar avatar-lg" style={{background: 'var(--primary)'}}>
            {displayName?.[0]?.toUpperCase() || 'S'}
          </div>
          <div className="sidebar-profile-info">
            <div className="sidebar-profile-name">{displayName || 'SampleCraft'}</div>
            <div className="sidebar-profile-id">{userId || '@samplecraft:matrix.org'}</div>
          </div>
        </div>
      </div>
      
      {/* Menu */}
      <div className="sidebar-menu">
        <button
          className={`sidebar-menu-item ${activeTab === 'account' ? 'active' : ''}`}
          onClick={() => setActiveTab('account')}
        >
          <span className="sidebar-menu-icon">👤</span>
          Konto verwalten
        </button>
        
        <button
          className={`sidebar-menu-item ${activeTab === 'backup' ? 'active' : ''}`}
          onClick={() => setShowBackupModal(true)}
        >
          <span className="sidebar-menu-icon">☁️</span>
          Chat-Backup
        </button>
        
        <button
          className={`sidebar-menu-item ${activeTab === 'style' ? 'active' : ''}`}
          onClick={() => setActiveTab('style')}
        >
          <span className="sidebar-menu-icon">🎨</span>
          Ändere Deinen Style
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('notifications')}
        >
          <span className="sidebar-menu-icon">🔔</span>
          Benachrichtigungen
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('devices')}
        >
          <span className="sidebar-menu-icon">📱</span>
          Geräte
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('chat')}
        >
          <span className="sidebar-menu-icon">💬</span>
          Chat
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('security')}
        >
          <span className="sidebar-menu-icon">🔒</span>
          Sicherheit
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('privacy')}
        >
          <span className="sidebar-menu-icon">🔐</span>
          Privatsphäre
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => setActiveTab('about')}
        >
          <span className="sidebar-menu-icon">ℹ️</span>
          Über matrix.org
        </button>
        
        <button
          className="sidebar-menu-item"
          onClick={() => {
            if (confirm('Wirklich abmelden?')) {
              window.location.reload();
            }
          }}
        >
          <span className="sidebar-menu-icon">🚪</span>
          Abmelden
        </button>
      </div>
      
      {/* Content Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '24px',
        background: 'var(--bg-surface)',
        borderLeft: '1px solid var(--border)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{fontSize: '20px', fontWeight: '500'}}>
            {activeTab === 'style' && 'Ändere Deinen Style'}
            {activeTab === 'account' && 'Konto verwalten'}
            {activeTab === 'notifications' && 'Benachrichtigungen'}
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {/* Style Tab Content */}
        {activeTab === 'style' && (
          <div>
            {/* Light/Dark Toggle */}
            <ThemeToggle />
            
            {/* Color Picker */}
            <ColorPicker />
            
            {/* Message Preview */}
            <MessagePreview />
            
            {/* Font Size */}
            <FontSizeSlider />
            
            {/* Wallpaper */}
            <WallpaperSelector />
            
            {/* Info */}
            <div style={{
              marginTop: '32px',
              padding: '16px',
              background: 'rgba(var(--primary-rgb), 0.1)',
              borderRadius: '12px',
              fontSize: '13px',
              color: 'var(--text-secondary)',
              lineHeight: '1.5'
            }}>
              <strong style={{color: 'var(--primary)'}}>💡 Tipp:</strong><br/>
              Deine Theme-Einstellungen werden automatisch gespeichert!
            </div>
          </div>
        )}
        
        {/* Account Tab Content */}
        {activeTab === 'account' && (
          <div>
            <div style={{
              padding: '16px',
              background: 'var(--bg-hover)',
              borderRadius: '12px',
              marginBottom: '16px'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px',
                marginBottom: '12px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '24px',
                  fontWeight: '500'
                }}>
                  {displayName?.[0]?.toUpperCase() || '?'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '500', fontSize: '16px' }}>
                    {displayName || 'Unbekannt'}
                  </div>
                  <div style={{ 
                    fontSize: '13px', 
                    color: 'var(--text-secondary)',
                    wordBreak: 'break-all'
                  }}>
                    {userId}
                  </div>
                </div>
              </div>
              
              <button
                className="btn-primary"
                onClick={() => setShowAccountSettings(true)}
                style={{ width: '100%' }}
              >
                ⚙️ Account bearbeiten
              </button>
            </div>
            
            <div style={{
              padding: '16px',
              background: 'rgba(var(--primary-rgb), 0.1)',
              borderRadius: '12px',
              fontSize: '13px',
              lineHeight: '1.5',
              color: 'var(--text-secondary)'
            }}>
              <strong>💡 Tipp:</strong> Hier kannst du dein Profilbild, deinen Anzeigenamen und andere Account-Einstellungen ändern.
            </div>
          </div>
        )}
        
        {/* Notifications & Other tabs */}
        {(activeTab === 'notifications' || activeTab === 'security' || activeTab === 'chat') && (
          <div style={{
            padding: '32px',
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}>
            <div style={{fontSize: '48px', marginBottom: '16px'}}>⚙️</div>
            <div>Diese Einstellung ist in Entwicklung...</div>
          </div>
        )}
      </div>
      
      {/* Chat Backup Modal */}
      {showBackupModal && (
        <ChatBackupModal onClose={() => setShowBackupModal(false)} />
      )}
      
      {/* Account Settings Modal */}
      {showAccountSettings && client && (
        <AccountSettings
          client={client}
          userId={userId}
          displayName={displayName}
          onClose={() => setShowAccountSettings(false)}
          onUpdate={() => {
            // Refresh will happen on next sync
            console.log('Account updated');
          }}
        />
      )}
    </div>
  );
}
