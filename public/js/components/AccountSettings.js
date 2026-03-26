// ════════════════════════════════════════════════════════════════
// Account Settings Component
// ════════════════════════════════════════════════════════════════

function AccountSettings({ client, userId, displayName, onClose, onUpdate }) {
  const [newDisplayName, setNewDisplayName] = useState(displayName || '');
  const [newAvatarUrl, setNewAvatarUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);
  
  // Get current avatar
  useEffect(() => {
    if (client && userId) {
      const avatarUrl = client.getUser(userId)?.avatarUrl;
      if (avatarUrl) {
        setNewAvatarUrl(client.mxcUrlToHttp(avatarUrl));
      }
    }
  }, [client, userId]);
  
  // Upload avatar
  async function handleAvatarUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !client) return;
    
    setIsUploading(true);
    
    try {
      // Upload to Matrix
      const response = await client.uploadContent(file, {
        name: file.name,
        type: file.type
      });
      
      // Set avatar
      await client.setAvatarUrl(response.content_uri);
      
      // Update display
      const httpUrl = client.mxcUrlToHttp(response.content_uri);
      setNewAvatarUrl(httpUrl);
      
      alert('✅ Profilbild aktualisiert!');
      
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error('Avatar upload failed:', error);
      alert('❌ Profilbild konnte nicht hochgeladen werden: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  }
  
  // Save display name
  async function handleSaveDisplayName() {
    if (!client || !newDisplayName.trim()) return;
    
    setIsSaving(true);
    
    try {
      await client.setDisplayName(newDisplayName.trim());
      
      alert('✅ Anzeigename aktualisiert!');
      
      if (onUpdate) {
        onUpdate();
      }
    } catch (error) {
      console.error('Display name update failed:', error);
      alert('❌ Anzeigename konnte nicht aktualisiert werden: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        style={{ maxWidth: '500px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500' }}>
            Account Einstellungen
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {/* Avatar Section */}
        <div style={{ marginBottom: '24px', textAlign: 'center' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: newAvatarUrl 
              ? `url(${newAvatarUrl}) center/cover` 
              : 'var(--primary)',
            margin: '0 auto 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            color: 'white',
            fontWeight: '500',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {!newAvatarUrl && (newDisplayName?.[0]?.toUpperCase() || '?')}
            
            {isUploading && (
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <div className="spinner" />
              </div>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleAvatarUpload}
          />
          
          <button
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            📷 Profilbild ändern
          </button>
        </div>
        
        {/* Display Name */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Anzeigename
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={newDisplayName}
              onChange={(e) => setNewDisplayName(e.target.value)}
              placeholder="Dein Name"
              disabled={isSaving}
              style={{ flex: 1 }}
            />
            <button
              className="btn-primary"
              onClick={handleSaveDisplayName}
              disabled={isSaving || !newDisplayName.trim() || newDisplayName === displayName}
            >
              {isSaving ? '...' : '✓'}
            </button>
          </div>
        </div>
        
        {/* User ID */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Matrix ID
          </label>
          <div style={{
            padding: '12px',
            background: 'var(--bg-hover)',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '14px',
            color: 'var(--text-secondary)',
            wordBreak: 'break-all'
          }}>
            {userId}
          </div>
        </div>
        
        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end'
        }}>
          <button
            className="btn-secondary"
            onClick={onClose}
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
