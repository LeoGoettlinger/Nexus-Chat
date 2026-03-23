// ════════════════════════════════════════════════════════════════
// InputBar Component - With Voice & GIF buttons!
// ════════════════════════════════════════════════════════════════

function InputBar({ onSendMessage }) {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  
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
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            
            {/* Bottom Actions (Voice, Sticker, GIF, Emoji) */}
            <div style={{display: 'flex', gap: '4px'}}>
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
    </div>
  );
}
