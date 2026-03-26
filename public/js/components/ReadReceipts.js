// ════════════════════════════════════════════════════════════════
// Read Receipts Component
// ════════════════════════════════════════════════════════════════

// Read Receipts Display
function ReadReceipts({ client, room, eventId }) {
  const [receipts, setReceipts] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  
  useEffect(() => {
    if (!client || !room || !eventId) return;
    
    // Get read receipts for this event
    const roomMembers = room.getJoinedMembers();
    const readReceipts = [];
    
    roomMembers.forEach(member => {
      const receipt = room.getReadReceiptForUserId(member.userId);
      if (receipt && receipt.eventId === eventId) {
        readReceipts.push({
          userId: member.userId,
          displayName: member.name || member.userId,
          timestamp: receipt.data.ts
        });
      }
    });
    
    setReceipts(readReceipts);
  }, [client, room, eventId]);
  
  if (receipts.length === 0) return null;
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      marginTop: '4px',
      fontSize: '12px',
      color: 'var(--text-secondary)'
    }}>
      {/* Read indicator */}
      <span style={{ fontSize: '14px' }}>✓✓</span>
      
      {/* Read by count */}
      <span 
        onClick={() => setShowDetails(!showDetails)}
        style={{ cursor: 'pointer' }}
      >
        Gelesen von {receipts.length}
      </span>
      
      {/* Details popup */}
      {showDetails && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          right: 0,
          marginBottom: '8px',
          background: 'var(--bg-surface)',
          borderRadius: '8px',
          boxShadow: 'var(--shadow-lg)',
          padding: '8px',
          minWidth: '200px',
          zIndex: 10
        }}>
          <div style={{
            fontSize: '12px',
            fontWeight: '500',
            marginBottom: '8px',
            color: 'var(--text-primary)'
          }}>
            Gelesen von:
          </div>
          {receipts.map(r => (
            <div
              key={r.userId}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px',
                fontSize: '12px'
              }}
            >
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '10px',
                flexShrink: 0
              }}>
                {r.displayName[0]?.toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                {r.displayName}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Typing Indicators
function TypingIndicators({ room }) {
  const [typingUsers, setTypingUsers] = useState([]);
  
  useEffect(() => {
    if (!room) return;
    
    function handleTyping() {
      const typing = room.getTypingUsers();
      setTypingUsers(typing);
    }
    
    // Listen to typing events
    room.on('Room.timeline', handleTyping);
    
    return () => {
      room.off('Room.timeline', handleTyping);
    };
  }, [room]);
  
  if (typingUsers.length === 0) return null;
  
  const names = typingUsers.map(u => u.name || u.userId).join(', ');
  
  return (
    <div style={{
      padding: '8px 16px',
      fontSize: '13px',
      color: 'var(--text-secondary)',
      fontStyle: 'italic'
    }}>
      <span className="typing-indicator">●</span>
      {' '}
      {names} {typingUsers.length === 1 ? 'schreibt' : 'schreiben'}...
    </div>
  );
}

// Message Status Indicator
function MessageStatus({ message, client, room }) {
  const [status, setStatus] = useState('sending');
  
  useEffect(() => {
    if (!message || !client || !room) return;
    
    // Check if message is sent
    if (message.status === 'sent') {
      setStatus('sent');
      
      // Check for read receipts
      const roomMembers = room.getJoinedMembers();
      const hasReceipts = roomMembers.some(member => {
        if (member.userId === client.getUserId()) return false;
        const receipt = room.getReadReceiptForUserId(member.userId);
        return receipt && receipt.eventId === message.id;
      });
      
      if (hasReceipts) {
        setStatus('read');
      }
    }
  }, [message, client, room]);
  
  return (
    <span style={{
      fontSize: '14px',
      marginLeft: '4px',
      color: status === 'read' ? 'var(--primary)' : 'var(--text-secondary)'
    }}>
      {status === 'sending' && '○'}
      {status === 'sent' && '✓'}
      {status === 'read' && '✓✓'}
    </span>
  );
}
