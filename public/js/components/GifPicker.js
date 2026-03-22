// ════════════════════════════════════════════════════════════════
// GifPicker Component - With Tenor API
// ════════════════════════════════════════════════════════════════

function GifPicker({ onSelect, onClose }) {
  const [gifs, setGifs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Tenor API Key (public key for demo)
  const TENOR_API_KEY = 'AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ';
  
  useEffect(() => {
    loadGifs();
  }, [search]);
  
  async function loadGifs() {
    setLoading(true);
    try {
      const query = search || 'trending';
      const url = `https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(query)}&key=${TENOR_API_KEY}&limit=20&media_filter=gif`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      setGifs(data.results || []);
    } catch (error) {
      console.error('Failed to load GIFs:', error);
      setGifs([]);
    }
    setLoading(false);
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h3 style={{fontSize: '18px', fontWeight: '500'}}>
            GIF auswählen
          </h3>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className="gif-picker">
          {/* Search */}
          <div className="gif-picker-search">
            <input
              type="text"
              placeholder="GIF suchen..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          
          {/* GIF Grid */}
          <div className="gif-picker-grid">
            {loading ? (
              <div style={{
                gridColumn: '1 / -1',
                padding: '32px',
                textAlign: 'center',
                color: 'var(--text-secondary)'
              }}>
                <div className="spinner" style={{margin: '0 auto'}} />
                <div style={{marginTop: '16px'}}>Lädt GIFs...</div>
              </div>
            ) : gifs.length === 0 ? (
              <div style={{
                gridColumn: '1 / -1',
                padding: '32px',
                textAlign: 'center',
                color: 'var(--text-secondary)'
              }}>
                Keine GIFs gefunden
              </div>
            ) : (
              gifs.map((gif) => (
                <div
                  key={gif.id}
                  className="gif-picker-item"
                  onClick={() => onSelect(gif.media_formats.gif.url)}
                >
                  <img
                    src={gif.media_formats.tinygif.url}
                    alt={gif.content_description || 'GIF'}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
