// ════════════════════════════════════════════════════════════════
// CallManager Component - Audio/Video Calls via Jitsi Meet
// ════════════════════════════════════════════════════════════════

function CallManager({ roomId, roomName, onSendMessage }) {
  const [showCallMenu, setShowCallMenu] = useState(false);
  const [showPermanentRoomMenu, setShowPermanentRoomMenu] = useState(false);
  
  // Generate unique call room name (for temporary calls)
  function generateCallRoom() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `nexus-${roomId}-${timestamp}-${random}`;
  }
  
  // Generate permanent call room name (same every time)
  function generatePermanentRoom() {
    // Use room ID to create consistent room name
    // Replace special characters for URL compatibility
    const cleanRoomId = roomId.replace(/[^a-zA-Z0-9]/g, '-');
    return `nexus-permanent-${cleanRoomId}`;
  }
  
  // Start Audio Call
  function startAudioCall() {
    const callRoom = generateCallRoom();
    const jitsiUrl = `https://meet.jit.si/${callRoom}#config.startWithAudioMuted=false&config.startWithVideoMuted=true`;
    
    // Open Jitsi in new tab
    window.open(jitsiUrl, '_blank');
    
    // Send message to chat
    const message = `📞 Audioanruf gestartet!\n\nTritt dem Anruf bei: ${jitsiUrl}`;
    onSendMessage(message);
    
    setShowCallMenu(false);
  }
  
  // Start Video Call
  function startVideoCall() {
    const callRoom = generateCallRoom();
    const jitsiUrl = `https://meet.jit.si/${callRoom}`;
    
    // Open Jitsi in new tab
    window.open(jitsiUrl, '_blank');
    
    // Send message to chat
    const message = `📹 Videoanruf gestartet!\n\nTritt dem Anruf bei: ${jitsiUrl}`;
    onSendMessage(message);
    
    setShowCallMenu(false);
  }
  
  // Alternative: Use fairmeeting (European Jitsi instance)
  function startVideoCallFairmeeting() {
    const callRoom = generateCallRoom();
    const fairUrl = `https://call.fairkom.eu/${callRoom}`;
    
    window.open(fairUrl, '_blank');
    
    const message = `📹 Videoanruf gestartet (Fairmeeting)!\n\nTritt dem Anruf bei: ${fairUrl}`;
    onSendMessage(message);
    
    setShowCallMenu(false);
  }
  
  // Alternative: Use kMeet (German Jitsi instance)
  function startVideoCallKMeet() {
    const callRoom = generateCallRoom();
    const kmeetUrl = `https://kmeet.de/${callRoom}`;
    
    window.open(kmeetUrl, '_blank');
    
    const message = `📹 Videoanruf gestartet (kMeet)!\n\nTritt dem Anruf bei: ${kmeetUrl}`;
    onSendMessage(message);
    
    setShowCallMenu(false);
  }
  
  // Permanent Room - Jitsi
  function startPermanentRoomJitsi() {
    const callRoom = generatePermanentRoom();
    const jitsiUrl = `https://meet.jit.si/${callRoom}`;
    
    window.open(jitsiUrl, '_blank');
    
    const message = `🔒 Permanenter Raum (Jitsi)!\n\nImmer hier beitreten: ${jitsiUrl}\n\n💡 Dieser Link bleibt gleich - speichere ihn für zukünftige Calls!`;
    onSendMessage(message);
    
    setShowCallMenu(false);
    setShowPermanentRoomMenu(false);
  }
  
  // Permanent Room - kMeet
  function startPermanentRoomKMeet() {
    const callRoom = generatePermanentRoom();
    const kmeetUrl = `https://kmeet.de/${callRoom}`;
    
    window.open(kmeetUrl, '_blank');
    
    const message = `🔒 Permanenter Raum (kMeet)!\n\nImmer hier beitreten: ${kmeetUrl}\n\n💡 Dieser Link bleibt gleich - speichere ihn für zukünftige Calls!`;
    onSendMessage(message);
    
    setShowCallMenu(false);
    setShowPermanentRoomMenu(false);
  }
  
  // Permanent Room - Fairmeeting
  function startPermanentRoomFairmeeting() {
    const callRoom = generatePermanentRoom();
    const fairUrl = `https://call.fairkom.eu/${callRoom}`;
    
    window.open(fairUrl, '_blank');
    
    const message = `🔒 Permanenter Raum (Fairmeeting)!\n\nImmer hier beitreten: ${fairUrl}\n\n💡 Dieser Link bleibt gleich - speichere ihn für zukünftige Calls!`;
    onSendMessage(message);
    
    setShowCallMenu(false);
    setShowPermanentRoomMenu(false);
  }
  
  return (
    <div style={{ position: 'relative' }}>
      {/* Call Button */}
      <button
        className="btn-icon"
        onClick={() => setShowCallMenu(!showCallMenu)}
        title="Anruf starten"
      >
        📞
      </button>
      
      {/* Call Menu */}
      {showCallMenu && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: '8px',
          background: 'var(--bg-surface)',
          borderRadius: '12px',
          padding: '8px',
          boxShadow: 'var(--shadow-lg)',
          minWidth: '200px',
          zIndex: 100
        }}>
          <button
            onClick={startAudioCall}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🎤</span>
            <span>Audioanruf</span>
          </button>
          
          <button
            onClick={startVideoCall}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>📹</span>
            <span>Videoanruf (Jitsi)</span>
          </button>
          
          <button
            onClick={startVideoCallFairmeeting}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🇪🇺</span>
            <span>Videoanruf (Fairmeeting)</span>
          </button>
          
          <button
            onClick={startVideoCallKMeet}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🇩🇪</span>
            <span>Videoanruf (kMeet)</span>
          </button>
          
          <div style={{
            borderTop: '1px solid var(--border)',
            margin: '8px 0'
          }} />
          
          {/* Permanent Room Option */}
          <button
            onClick={() => setShowPermanentRoomMenu(true)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🔒</span>
            <div>
              <div>Permanenter Raum</div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Gleicher Link für wiederkehrende Meetings
              </div>
            </div>
          </button>
          
          <div style={{
            padding: '8px 12px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            borderTop: '1px solid var(--border)',
            marginTop: '8px'
          }}>
            💡 Call-Link wird im Chat gepostet
          </div>
        </div>
      )}
      
      {/* Permanent Room Sub-Menu */}
      {showPermanentRoomMenu && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          marginTop: '8px',
          background: 'var(--bg-surface)',
          borderRadius: '12px',
          padding: '8px',
          boxShadow: 'var(--shadow-lg)',
          minWidth: '250px',
          zIndex: 101
        }}>
          <div style={{
            padding: '8px 12px',
            fontSize: '14px',
            fontWeight: '500',
            color: 'var(--text-primary)',
            borderBottom: '1px solid var(--border)',
            marginBottom: '8px'
          }}>
            🔒 Permanenter Raum - Service wählen
          </div>
          
          <button
            onClick={startPermanentRoomJitsi}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🌍</span>
            <span>Jitsi Meet</span>
          </button>
          
          <button
            onClick={startPermanentRoomKMeet}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🇩🇪</span>
            <span>kMeet</span>
          </button>
          
          <button
            onClick={startPermanentRoomFairmeeting}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'var(--text-primary)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <span style={{ fontSize: '20px' }}>🇪🇺</span>
            <span>Fairmeeting</span>
          </button>
          
          <button
            onClick={() => {
              setShowPermanentRoomMenu(false);
              setShowCallMenu(true);
            }}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: '8px',
              background: 'transparent',
              border: 'none',
              textAlign: 'center',
              cursor: 'pointer',
              fontSize: '12px',
              color: 'var(--text-secondary)',
              borderTop: '1px solid var(--border)',
              marginTop: '8px',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            ← Zurück
          </button>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// NotificationManager - PWA Push Notifications
// ════════════════════════════════════════════════════════════════

function NotificationManager() {
  const [permission, setPermission] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  
  async function requestPermission() {
    if (typeof Notification === 'undefined') {
      alert('Benachrichtigungen werden in diesem Browser nicht unterstützt.');
      return;
    }
    
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      
      if (result === 'granted') {
        // Show test notification
        new Notification('NEXUS Benachrichtigungen aktiviert! 🎉', {
          body: 'Du erhältst jetzt Benachrichtigungen für neue Nachrichten.',
          icon: '/icon-192.png',
          badge: '/icon-192.png'
        });
      }
    } catch (error) {
      console.error('Notification permission error:', error);
    }
  }
  
  // Send notification (called when new message arrives)
  function sendNotification(title, body, icon) {
    if (permission === 'granted' && typeof Notification !== 'undefined') {
      new Notification(title, {
        body,
        icon: icon || '/icon-192.png',
        badge: '/icon-192.png',
        tag: 'nexus-message',
        requireInteraction: false,
        silent: false
      });
    }
  }
  
  return {
    permission,
    requestPermission,
    sendNotification,
    isSupported: typeof Notification !== 'undefined'
  };
}
