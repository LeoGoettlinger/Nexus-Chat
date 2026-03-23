// ════════════════════════════════════════════════════════════════
// StickerPicker Component - Sticker support!
// ════════════════════════════════════════════════════════════════

function StickerPicker({ onSelect, onClose }) {
  const [activeCategory, setActiveCategory] = useState('emoji');
  
  // Sticker categories
  const STICKERS = {
    emoji: ['😀', '😂', '🤣', '😊', '😍', '🥰', '😘', '😎', '🤔', '🤗', '🙄', '😴', '🤤', '😭', '😤', '😡', '🤬', '😱', '😨', '😰'],
    hands: ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '👏', '🙌', '👐', '🤲', '🙏', '✊', '👊', '🤛', '🤜', '👋', '🤚', '🖐️', '✋'],
    hearts: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️'],
    animals: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆'],
    food: ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🥑', '🍆', '🥔', '🥕', '🌽', '🌶️'],
    activities: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🎿', '⛷️', '🏂', '⛸️'],
    travel: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚', '🚛', '🚜', '🏍️', '🛵', '🚲', '🛴', '🚏', '🛣️'],
    objects: ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📞', '☎️']
  };
  
  const categories = [
    { id: 'emoji', label: '😀 Smileys', icon: '😀' },
    { id: 'hands', label: '👋 Hände', icon: '👋' },
    { id: 'hearts', label: '❤️ Herzen', icon: '❤️' },
    { id: 'animals', label: '🐶 Tiere', icon: '🐶' },
    { id: 'food', label: '🍎 Essen', icon: '🍎' },
    { id: 'activities', label: '⚽ Sport', icon: '⚽' },
    { id: 'travel', label: '🚗 Reisen', icon: '🚗' },
    { id: 'objects', label: '📱 Objekte', icon: '📱' }
  ];
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{maxWidth: '500px'}}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h3 style={{fontSize: '18px', fontWeight: '500'}}>
            Sticker auswählen
          </h3>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {/* Categories */}
        <div style={{
          display: 'flex',
          gap: '4px',
          padding: '8px',
          background: 'var(--bg-primary)',
          borderRadius: '12px',
          marginBottom: '16px',
          overflowX: 'auto'
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                background: activeCategory === cat.id ? 'var(--primary)' : 'transparent',
                color: activeCategory === cat.id ? 'white' : 'var(--text-secondary)',
                fontSize: '20px',
                border: 'none',
                cursor: 'pointer',
                transition: 'var(--transition)',
                whiteSpace: 'nowrap'
              }}
              title={cat.label}
            >
              {cat.icon}
            </button>
          ))}
        </div>
        
        {/* Stickers Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: '8px',
          maxHeight: '400px',
          overflowY: 'auto',
          padding: '8px'
        }}>
          {STICKERS[activeCategory].map((sticker, i) => (
            <button
              key={i}
              onClick={() => {
                onSelect(sticker);
                onClose();
              }}
              style={{
                width: '48px',
                height: '48px',
                fontSize: '32px',
                background: 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'var(--transition)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              {sticker}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
