// ════════════════════════════════════════════════════════════════
// InputBar Component - With Voice & GIF buttons!
// ════════════════════════════════════════════════════════════════

function InputBar({ onSendMessage, client, room }) {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [showPollModal, setShowPollModal] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const [mentionUsers, setMentionUsers] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  
  // Get room members for @mentions
  useEffect(() => {
    if (room && client) {
      const members = room.getJoinedMembers();
      setMentionUsers(members.map(m => ({
        userId: m.userId,
        displayName: m.name
      })));
    }
  }, [room, client]);
  
  // Detect @ mentions
  function handleMessageChange(e) {
    const text = e.target.value;
    setMessage(text);
    
    // Check for @ mention
    const cursorPos = e.target.selectionStart;
    const textBeforeCursor = text.substring(0, cursorPos);
    const lastAtPos = textBeforeCursor.lastIndexOf('@');
    
    if (lastAtPos !== -1 && lastAtPos === textBeforeCursor.length - 1) {
      // Just typed @
      setShowMentions(true);
      setMentionQuery('');
    } else if (lastAtPos !== -1) {
      const query = textBeforeCursor.substring(lastAtPos + 1);
      if (query && !query.includes(' ')) {
        setShowMentions(true);
        setMentionQuery(query);
      } else {
        setShowMentions(false);
      }
    } else {
      setShowMentions(false);
    }
  }
  
  // Select mention
  function handleSelectMention(user) {
    const cursorPos = textareaRef.current.selectionStart;
    const textBeforeCursor = message.substring(0, cursorPos);
    const lastAtPos = textBeforeCursor.lastIndexOf('@');
    
    const newMessage = 
      message.substring(0, lastAtPos) +
      `@${user.displayName || user.userId} ` +
      message.substring(cursorPos);
    
    setMessage(newMessage);
    setShowMentions(false);
    textareaRef.current?.focus();
  }
  
  function handleSend() {
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
      textareaRef.current?.focus();
    }
  }
  
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }
  
  // Create Poll
  async function handleCreatePoll(question, options) {
    if (!client || !room) return;
    
    try {
      // Send poll as MSC3381 event
      await client.sendEvent(room.roomId, 'org.matrix.msc3381.poll.start', {
        'org.matrix.msc3381.poll.start': {
          question: {
            'org.matrix.msc1767.text': question
          },
          kind: 'org.matrix.msc3381.poll.disclosed',
          max_selections: 1,
          answers: options.map((opt, i) => ({
            id: `option_${i}`,
            'org.matrix.msc1767.text': opt
          }))
        },
        'm.text': `📊 Poll: ${question}\n${options.map((o, i) => `${i + 1}. ${o}`).join('\n')}`
      });
      
      console.log('Poll created successfully');
    } catch (error) {
      console.error('Poll creation failed:', error);
      alert('Poll konnte nicht erstellt werden: ' + error.message);
    }
  }
  
  // ─── Drag & Drop Handlers ───
  function handleDragEnter(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }
  
  function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }
  
  function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
  }
  
  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  }
  
  function handleFileUpload(files) {
    const file = files[0];
    console.log('File uploaded:', file.name);
    alert(`Datei hochgeladen: ${file.name}\n(Demo - würde jetzt gesendet)`);
  }
  
  return (
    <div 
      className="input-bar"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag & Drop Overlay */}
      {isDragging && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(var(--primary-rgb), 0.1)',
          border: '2px dashed var(--primary)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: '500',
          color: 'var(--primary)',
          zIndex: 10,
          pointerEvents: 'none'
        }}>
          📁 Datei hier ablegen...
        </div>
      )}
      
      {/* Left Actions */}
      <div className="input-bar-actions-left">
        {/* File Attachment */}
        <input
          ref={fileInputRef}
          type="file"
          style={{display: 'none'}}
          onChange={(e) => {
            if (e.target.files?.length > 0) {
              handleFileUpload(e.target.files);
            }
          }}
        />
        <button 
          className="btn-icon"
          onClick={() => fileInputRef.current?.click()}
          title="Datei anhängen"
        >
          📎
        </button>
      </div>
      
      {/* Main Input Area */}
      <div className="input-bar-main">
        {isRecordingVoice ? (
          <VoiceRecorder
            onStop={(audioBlob) => {
              console.log('Voice recorded:', audioBlob);
              setIsRecordingVoice(false);
              alert('Sprachnachricht aufgenommen! (Demo)');
            }}
            onCancel={() => setIsRecordingVoice(false)}
          />
        ) : (
          <>
            <textarea
              ref={textareaRef}
              className="input-bar-textarea"
              placeholder="Schreibe eine Nachricht ..."
              value={message}
              onChange={handleMessageChange}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            
            {/* Bottom Actions (Voice, Sticker, GIF, Emoji, Poll) */}
            <div style={{display: 'flex', gap: '4px'}}>
              {/* Poll Button */}
              <button
                className="btn-icon"
                onClick={() => setShowPollModal(true)}
                title="Umfrage erstellen"
              >
                📊
              </button>
              
              {/* Voice Message Button */}
              <button
                className="btn-icon"
                onClick={() => setIsRecordingVoice(true)}
                title="Sprachnachricht"
              >
                🎤
              </button>
              
              {/* Sticker Picker Button */}
              <button
                className="btn-icon"
                onClick={() => setShowStickerPicker(!showStickerPicker)}
                title="Sticker senden"
              >
                😺
              </button>
              
              {/* GIF Picker Button */}
              <button
                className="btn-icon"
                onClick={() => setShowGifPicker(!showGifPicker)}
                title="GIF senden"
              >
                🎬
              </button>
              
              {/* Emoji Picker Button */}
              <button
                className="btn-icon"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                title="Emoji"
              >
                😀
              </button>
            </div>
          </>
        )}
      </div>
      
      {/* Send Button */}
      <button
        className="input-bar-send"
        onClick={handleSend}
        disabled={!message.trim()}
        title="Senden"
      >
        ➤
      </button>
      
      {/* Emoji Picker Modal */}
      {showEmojiPicker && (
        <EmojiPicker
          onSelect={(emoji) => {
            setMessage(message + emoji);
            setShowEmojiPicker(false);
            textareaRef.current?.focus();
          }}
          onClose={() => setShowEmojiPicker(false)}
        />
      )}
      
      {/* GIF Picker Modal */}
      {showGifPicker && (
        <GifPicker
          onSelect={(gifUrl) => {
            console.log('GIF selected:', gifUrl);
            setShowGifPicker(false);
            alert('GIF wird gesendet! (Demo)');
          }}
          onClose={() => setShowGifPicker(false)}
        />
      )}
      
      {/* Sticker Picker Modal */}
      {showStickerPicker && (
        <StickerPicker
          onSelect={(sticker) => {
            setMessage(message + sticker);
            setShowStickerPicker(false);
            textareaRef.current?.focus();
          }}
          onClose={() => setShowStickerPicker(false)}
        />
      )}
      
      {/* Poll Creation Modal */}
      {showPollModal && (
        <CreatePollModal
          onClose={() => setShowPollModal(false)}
          onCreatePoll={(question, options) => {
            handleCreatePoll(question, options);
            setShowPollModal(false);
          }}
        />
      )}
    </div>
  );
}
