// ════════════════════════════════════════════════════════════════
// E2EE Setup & Management
// ════════════════════════════════════════════════════════════════

const E2EEManager = {
  // Initialize E2EE for client
  async initialize(client) {
    if (!client) return false;
    
    try {
      // Check if crypto is available
      if (!client.getCrypto()) {
        console.log('E2EE: Crypto module not available');
        return false;
      }
      
      // Initialize crypto
      await client.initCrypto();
      console.log('✅ E2EE initialized');
      
      return true;
    } catch (error) {
      console.error('E2EE initialization failed:', error);
      return false;
    }
  },
  
  // Setup device verification
  async setupDeviceVerification(client) {
    if (!client) return;
    
    try {
      // Get crypto instance
      const crypto = client.getCrypto();
      if (!crypto) return;
      
      // Setup cross-signing if not already done
      const crossSigningStatus = await crypto.getCrossSigningStatus();
      
      if (!crossSigningStatus.publicKeysOnDevice) {
        console.log('E2EE: Setting up cross-signing...');
        // This would require user interaction for security key
        // For now, we just log it
      }
    } catch (error) {
      console.error('Device verification setup failed:', error);
    }
  },
  
  // Check if room is encrypted
  isRoomEncrypted(client, roomId) {
    if (!client || !roomId) return false;
    
    try {
      const room = client.getRoom(roomId);
      if (!room) return false;
      
      return client.isRoomEncrypted(roomId);
    } catch (error) {
      console.error('Check room encryption failed:', error);
      return false;
    }
  },
  
  // Get encryption info for room
  getEncryptionInfo(client, roomId) {
    if (!client || !roomId) return null;
    
    try {
      const encrypted = this.isRoomEncrypted(client, roomId);
      
      return {
        encrypted,
        algorithm: encrypted ? 'm.megolm.v1.aes-sha2' : null,
        status: encrypted ? 'encrypted' : 'not_encrypted'
      };
    } catch (error) {
      console.error('Get encryption info failed:', error);
      return null;
    }
  }
};

// E2EE Status Component
function E2EEStatus({ client, room }) {
  const [encryptionInfo, setEncryptionInfo] = useState(null);
  
  useEffect(() => {
    if (client && room) {
      const info = E2EEManager.getEncryptionInfo(client, room.roomId);
      setEncryptionInfo(info);
    }
  }, [client, room]);
  
  if (!encryptionInfo) return null;
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      background: encryptionInfo.encrypted 
        ? 'rgba(0, 200, 83, 0.1)' 
        : 'var(--bg-hover)',
      borderRadius: '8px',
      fontSize: '13px',
      color: encryptionInfo.encrypted 
        ? '#00C853' 
        : 'var(--text-secondary)'
    }}>
      {encryptionInfo.encrypted ? (
        <>
          <span>🔒</span>
          <span>Ende-zu-Ende verschlüsselt</span>
        </>
      ) : (
        <>
          <span>🔓</span>
          <span>Nicht verschlüsselt</span>
        </>
      )}
    </div>
  );
}

// E2EE Setup Info Modal
function E2EEInfoModal({ onClose }) {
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
            🔒 Ende-zu-Ende-Verschlüsselung
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div style={{
          fontSize: '14px',
          lineHeight: '1.6',
          color: 'var(--text-primary)'
        }}>
          <p>
            <strong>Was ist E2EE?</strong><br/>
            Ende-zu-Ende-Verschlüsselung (E2EE) bedeutet, dass nur du und die Empfänger 
            eure Nachrichten lesen können. Niemand sonst - auch nicht der Server.
          </p>
          
          <p>
            <strong>Wie funktioniert es?</strong><br/>
            • Nachrichten werden auf deinem Gerät verschlüsselt<br/>
            • Nur die Empfänger haben die Schlüssel zum Entschlüsseln<br/>
            • Der Server sieht nur verschlüsselte Daten
          </p>
          
          <p>
            <strong>Wichtig:</strong><br/>
            • E2EE funktioniert nur in privaten Räumen<br/>
            • Alle Teilnehmer müssen E2EE unterstützen<br/>
            • Einmal aktiviert, kann E2EE nicht deaktiviert werden
          </p>
          
          <div style={{
            marginTop: '24px',
            padding: '16px',
            background: 'rgba(var(--primary-rgb), 0.1)',
            borderRadius: '8px',
            fontSize: '13px'
          }}>
            💡 <strong>Empfehlung:</strong> Aktiviere E2EE für alle privaten und sensiblen Gespräche!
          </div>
        </div>
        
        <div style={{
          marginTop: '24px',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button className="btn-primary" onClick={onClose}>
            Verstanden
          </button>
        </div>
      </div>
    </div>
  );
}
