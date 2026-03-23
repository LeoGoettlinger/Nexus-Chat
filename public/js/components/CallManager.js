// ════════════════════════════════════════════════════════════════
// CallManager Component - Audio/Video Calls via Jitsi Meet
// ════════════════════════════════════════════════════════════════

function CallManager({ roomId, roomName, onSendMessage }) {
  const [showCallMenu, setShowCallMenu] = useState(false);
  
  // Generate unique call room name
  function generateCallRoom() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `nexus-${roomId}-${timestamp}-${random}`;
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
