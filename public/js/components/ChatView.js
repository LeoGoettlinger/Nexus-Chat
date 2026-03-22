// ════════════════════════════════════════════════════════════════
// ChatView Component - With Messages & Input
// ════════════════════════════════════════════════════════════════

function ChatView({ room, messages, onSendMessage, client }) {
  const messagesEndRef = useRef(null);
  
  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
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
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Bar */}
      <InputBar onSendMessage={onSendMessage} />
    </div>
  );
}

// ─── Message Bubble ───
function MessageBubble({ message, isOwn }) {
  return (
    <div className={`message-bubble ${isOwn ? 'own' : 'other'}`}>
      {!isOwn && (
        <div className="message-sender">
          {message.sender}
        </div>
      )}
      
      <div className="message-content">
        <div className="message-text">
          {message.content.body}
        </div>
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
