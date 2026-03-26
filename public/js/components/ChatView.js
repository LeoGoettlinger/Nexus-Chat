// ════════════════════════════════════════════════════════════════
// ChatView Component - With Messages & Input
// ════════════════════════════════════════════════════════════════

function ChatView({ room, messages, onSendMessage, client }) {
  const messagesEndRef = useRef(null);
  
  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Send message wrapper
  function handleSendMessage(text) {
    onSendMessage(text);
  }
  
  return (
    <div className="chat-view-container">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="avatar">
            {room.name?.[0]?.toUpperCase() || 'C'}
          </div>
          <div>
            <div className="chat-header-title">{room.name || 'Chat'}</div>
            <div className="chat-header-subtitle">
              {room.getJoinedMemberCount()} Mitglieder
            </div>
          </div>
        </div>
        
        <div className="chat-header-actions">
          <CallManager
            roomId={room.roomId}
            roomName={room.name}
            onSendMessage={handleSendMessage}
          />
          <button className="btn-icon">🔍</button>
          <button className="btn-icon">⋮</button>
        </div>
      </div>
      
      {/* Messages */}
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)'
          }}>
            Noch keine Nachrichten
          </div>
        ) : (
          messages.map(msg => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={msg.sender === client?.getUserId()}
              client={client}
              room={room}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Bar */}
      <InputBar 
        onSendMessage={onSendMessage}
        client={client}
        room={room}
      />
    </div>
  );
}

// ─── Message Bubble ───
function MessageBubble({ message, isOwn, client, room }) {
  const [showActions, setShowActions] = useState(false);
  
  function handleLongPress() {
    setShowActions(true);
  }
  
  // Reply to message
  async function handleReply() {
    const replyText = prompt('Antwort auf diese Nachricht:');
    if (replyText && client && room) {
      try {
        await client.sendMessage(room.roomId, {
          msgtype: 'm.text',
          body: replyText,
          'm.relates_to': {
            'm.in_reply_to': {
              event_id: message.id
            }
          }
        });
        setShowActions(false);
      } catch (error) {
        console.error('Reply failed:', error);
        alert('Antwort konnte nicht gesendet werden');
      }
    }
  }
  
  // Edit message
  async function handleEdit() {
    const newText = prompt('Nachricht bearbeiten:', message.content.body);
    if (newText && newText !== message.content.body && client && room) {
      try {
        await client.sendMessage(room.roomId, {
          msgtype: 'm.text',
          body: '* ' + newText,
          'm.new_content': {
            msgtype: 'm.text',
            body: newText
          },
          'm.relates_to': {
            rel_type: 'm.replace',
            event_id: message.id
          }
        });
        setShowActions(false);
      } catch (error) {
        console.error('Edit failed:', error);
        alert('Nachricht konnte nicht bearbeitet werden');
      }
    }
  }
  
  // Delete message (redact)
  async function handleDelete() {
    if (confirm('Nachricht wirklich löschen?') && client && room) {
      try {
        await client.redactEvent(room.roomId, message.id);
        setShowActions(false);
      } catch (error) {
        console.error('Delete failed:', error);
        alert('Nachricht konnte nicht gelöscht werden');
      }
    }
  }
  
  // Forward message
  function handleForward() {
    // Copy message text to clipboard for easy forwarding
    navigator.clipboard.writeText(message.content.body);
    alert('Nachricht kopiert! Du kannst sie jetzt in einem anderen Chat einfügen.');
    setShowActions(false);
  }
  
  return (
    <div className={`message-bubble ${isOwn ? 'own' : 'other'}`}>
      {!isOwn && (
        <div className="message-sender">
          {message.sender}
        </div>
      )}
      
      <div 
        className="message-content"
        onClick={handleLongPress}
        onContextMenu={(e) => {
          e.preventDefault();
          setShowActions(true);
        }}
      >
        <MessageWithLinkPreviews content={message.content.body} />
        
        {/* Message Actions (on click/long-press) */}
        {showActions && (
          <div style={{
            position: 'absolute',
            top: '-40px',
            right: isOwn ? 0 : 'auto',
            left: isOwn ? 'auto' : 0,
            display: 'flex',
            gap: '4px',
            background: 'var(--bg-surface)',
            padding: '4px',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 10
          }}>
            <button 
              className="btn-icon"
              style={{fontSize: '16px', width: '32px', height: '32px'}}
              onClick={handleReply}
              title="Antworten"
            >
              ↩️
            </button>
            <button 
              className="btn-icon"
              style={{fontSize: '16px', width: '32px', height: '32px'}}
              onClick={handleForward}
              title="Weiterleiten"
            >
              ➡️
            </button>
            <button 
              className="btn-icon"
              style={{fontSize: '16px', width: '32px', height: '32px'}}
              onClick={() => {
                navigator.clipboard.writeText(message.content.body);
                alert('Kopiert!');
                setShowActions(false);
              }}
              title="Kopieren"
            >
              📋
            </button>
            {isOwn && (
              <>
                <button 
                  className="btn-icon"
                  style={{fontSize: '16px', width: '32px', height: '32px'}}
                  onClick={handleEdit}
                  title="Bearbeiten"
                >
                  ✏️
                </button>
                <button 
                  className="btn-icon"
                  style={{fontSize: '16px', width: '32px', height: '32px'}}
                  onClick={handleDelete}
                  title="Löschen"
                >
                  🗑️
                </button>
              </>
            )}
            <button 
              className="btn-icon"
              style={{fontSize: '16px', width: '32px', height: '32px'}}
              onClick={() => setShowActions(false)}
              title="Schließen"
            >
              ✕
            </button>
          </div>
        )}
      </div>
      
      <div className="message-time">
        {new Date(message.timestamp).toLocaleTimeString('de-DE', {
          hour: '2-digit',
          minute: '2-digit'
        })}
      </div>
    </div>
  );
}
