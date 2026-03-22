// ════════════════════════════════════════════════════════════════
// Additional Components
// ════════════════════════════════════════════════════════════════

// ─── Emoji Picker ───
function EmojiPicker({ onSelect, onClose }) {
  const emojis = [
    '😀', '😂', '😍', '🤔', '👍', '❤️', '🎉', '🔥',
    '👏', '😎', '🤗', '😅', '🙏', '💯', '✨', '🚀',
    '💚', '🧡', '💜', '💙'
  ];
  
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '100%',
        left: 0,
        marginBottom: '8px',
        background: 'var(--bg-surface)',
        borderRadius: '12px',
        padding: '12px',
        boxShadow: 'var(--shadow-lg)',
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: '8px',
        zIndex: 100
      }}
    >
      {emojis.map(emoji => (
        <button
          key={emoji}
          onClick={() => onSelect(emoji)}
          style={{
            width: '32px',
            height: '32px',
            fontSize: '20px',
            background: 'transparent',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'var(--transition)'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

// ─── FAB Button ───
function FAB({ onClick }) {
  return (
    <button className="fab" onClick={onClick}>
      +
    </button>
  );
}

// ─── Chat Backup Modal (FluffyChat Style - Screenshot 2) ───
function ChatBackupModal({ onClose }) {
  const [recoveryKey, setRecoveryKey] = useState('');
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content chat-backup-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px'
          }}
          className="btn-icon"
          onClick={onClose}
        >
          ✕
        </button>
        
        <div className="modal-header">
          <h2 className="modal-title">Chatsicherung einrichten</h2>
          <p className="modal-description">
            Um deine alten Nachrichten zu entsperren, gib bitte den
            Wiederherstellungsschlüssel ein, der in einer früheren
            Sitzung generiert wurde. Dein Wiederherstellungsschlüssel
            ist NICHT dein Passwort.
          </p>
        </div>
        
        <div className="recovery-input">
          <input
            type="text"
            placeholder="Wiederherstellungs-Schlüssel"
            value={recoveryKey}
            onChange={(e) => setRecoveryKey(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              fontSize: '14px'
            }}
          />
        </div>
        
        <button className="recovery-button">
          🔓 Entsperre alte Nachrichten
        </button>
        
        <div className="divider">Oder</div>
        
        <button className="alternative-button">
          📱 Von anderem Gerät übertragen
        </button>
        
        <button className="link-button">
          🔑 Wiederherstellungsschlüssel verloren?
        </button>
      </div>
    </div>
  );
}

// ─── Create Poll Modal ───
function CreatePollModal({ onClose, onCreatePoll }) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  
  function addOption() {
    if (options.length < 10) {
      setOptions([...options, '']);
    }
  }
  
  function removeOption(index) {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  }
  
  function handleSubmit() {
    if (question.trim() && options.every(o => o.trim())) {
      onCreatePoll(question, options.filter(o => o.trim()));
      onClose();
    }
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h3 style={{fontSize: '20px', fontWeight: '500'}}>
            Umfrage erstellen
          </h3>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div style={{marginBottom: '16px'}}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Frage
          </label>
          <input
            type="text"
            placeholder="Was möchtest du fragen?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            autoFocus
          />
        </div>
        
        <div style={{marginBottom: '16px'}}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Optionen
          </label>
          {options.map((option, index) => (
            <div key={index} style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '8px'
            }}>
              <input
                type="text"
                placeholder={`Option ${index + 1}`}
                value={option}
                onChange={(e) => {
                  const newOptions = [...options];
                  newOptions[index] = e.target.value;
                  setOptions(newOptions);
                }}
              />
              {options.length > 2 && (
                <button
                  className="btn-icon"
                  onClick={() => removeOption(index)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        
        {options.length < 10 && (
          <button
            className="btn-secondary"
            style={{width: '100%', marginBottom: '16px'}}
            onClick={addOption}
          >
            + Option hinzufügen
          </button>
        )}
        
        <button
          className="btn-primary"
          style={{width: '100%'}}
          onClick={handleSubmit}
        >
          Umfrage erstellen
        </button>
      </div>
    </div>
  );
}
