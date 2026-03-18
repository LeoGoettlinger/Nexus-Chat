// ═══════════════════════════════════════════════════════════════════
// NEXUS - VOICE MESSAGES & GIF SUPPORT
// Add this to your index.html before </body>
// ═══════════════════════════════════════════════════════════════════

// ─── VOICE MESSAGE RECORDING ───
class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
  }

  async startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.start();
      this.isRecording = true;
      return true;
    } catch (error) {
      console.error('Microphone access denied:', error);
      return false;
    }
  }

  async stopRecording() {
    return new Promise((resolve) => {
      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        this.isRecording = false;
        
        // Stop all tracks
        this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
        
        resolve(audioBlob);
      };

      this.mediaRecorder.stop();
    });
  }

  cancelRecording() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
      this.isRecording = false;
      this.audioChunks = [];
    }
  }
}

// ─── GIF PICKER (Tenor API - Google) ───
class GifPicker {
  constructor(apiKey = 'AIzaSyDKP1YOcxbZaVYx3DEMO_KEY') {
    this.apiKey = apiKey;
    this.baseUrl = 'https://tenor.googleapis.com/v2';
  }

  async search(query, limit = 20) {
    try {
      const response = await fetch(
        `${this.baseUrl}/search?q=${encodeURIComponent(query)}&key=${this.apiKey}&limit=${limit}&media_filter=gif`
      );
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('GIF search failed:', error);
      return [];
    }
  }

  async trending(limit = 20) {
    try {
      const response = await fetch(
        `${this.baseUrl}/featured?key=${this.apiKey}&limit=${limit}&media_filter=gif`
      );
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Failed to load trending GIFs:', error);
      return [];
    }
  }

  getGifUrl(gifObject, size = 'medium') {
    // Returns the GIF URL from Tenor result
    return gifObject?.media_formats?.gif?.url || gifObject?.media_formats?.tinygif?.url;
  }
}

// ─── REACT COMPONENTS ───

// Voice Message Button Component
function VoiceMessageButton({ onSend, client, roomId }) {
  const [isRecording, setIsRecording] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);

  const startRecording = async () => {
    const recorder = new VoiceRecorder();
    const success = await recorder.startRecording();
    
    if (success) {
      recorderRef.current = recorder;
      setIsRecording(true);
      setDuration(0);
      
      timerRef.current = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
    } else {
      alert('Mikrofon-Zugriff verweigert! Bitte erlaube den Zugriff in den Browser-Einstellungen.');
    }
  };

  const stopRecording = async () => {
    if (!recorderRef.current) return;
    
    clearInterval(timerRef.current);
    const audioBlob = await recorderRef.current.stopRecording();
    setIsRecording(false);
    setDuration(0);
    
    // Upload & send
    try {
      const file = new File([audioBlob], 'voice-message.webm', { type: 'audio/webm' });
      const upload = await client.uploadFile(file);
      
      await client.sendEvent(roomId, 'm.room.message', {
        msgtype: 'm.audio',
        body: 'Voice Message',
        url: upload.content_uri,
        info: {
          duration: duration * 1000,
          mimetype: 'audio/webm',
          size: audioBlob.size
        },
        'org.matrix.msc3245.voice': {}  // Mark as voice message
      });
      
      if (onSend) onSend();
    } catch (error) {
      alert('Upload fehlgeschlagen: ' + error.message);
    }
  };

  const cancelRecording = () => {
    if (recorderRef.current) {
      recorderRef.current.cancelRecording();
      clearInterval(timerRef.current);
      setIsRecording(false);
      setDuration(0);
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {isRecording ? (
        <>
          <div style={{
            padding: '6px 12px',
            background: '#EF5350',
            color: 'white',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}>
            <span style={{
              width: 8,
              height: 8,
              background: 'white',
              borderRadius: '50%',
              animation: 'pulse 1.5s infinite'
            }} />
            {formatDuration(duration)}
          </div>
          <button
            className="input-tool-btn"
            onClick={stopRecording}
            title="Senden"
            style={{ color: 'var(--primary)' }}
          >
            ⬆️
          </button>
          <button
            className="input-tool-btn"
            onClick={cancelRecording}
            title="Abbrechen"
            style={{ color: '#EF5350' }}
          >
            ✕
          </button>
        </>
      ) : (
        <button
          className="input-tool-btn"
          onClick={startRecording}
          title="Sprachnachricht"
        >
          🎤
        </button>
      )}
    </div>
  );
}

// GIF Picker Modal Component
function GifPickerModal({ onSelect, onClose }) {
  const [gifs, setGifs] = React.useState([]);
  const [search, setSearch] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const pickerRef = React.useRef(new GifPicker());

  React.useEffect(() => {
    loadTrending();
  }, []);

  const loadTrending = async () => {
    setLoading(true);
    const results = await pickerRef.current.trending(30);
    setGifs(results);
    setLoading(false);
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query.trim()) {
      loadTrending();
      return;
    }
    
    setLoading(true);
    const results = await pickerRef.current.search(query, 30);
    setGifs(results);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 600, maxHeight: '80vh' }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">🎬 GIF wählen</div>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="GIFs suchen..."
            style={{
              width: '100%',
              padding: 12,
              border: '1px solid var(--border)',
              borderRadius: 8,
              marginBottom: 16,
              fontSize: 15
            }}
            autoFocus
          />

          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>
              Lade GIFs...
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: 8,
              maxHeight: 400,
              overflowY: 'auto'
            }}>
              {gifs.map((gif, idx) => {
                const url = pickerRef.current.getGifUrl(gif);
                return (
                  <div
                    key={idx}
                    onClick={() => { onSelect(url); onClose(); }}
                    style={{
                      cursor: 'pointer',
                      borderRadius: 8,
                      overflow: 'hidden',
                      aspectRatio: '1',
                      background: '#f0f0f0',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img 
                      src={url} 
                      alt="GIF" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// USAGE EXAMPLE - Add to your ChatView component:
// ═══════════════════════════════════════════════════════════════════

/*
// In your InputBar section, add:

const [showGifPicker, setShowGifPicker] = useState(false);

<div className="input-toolbar">
  <button
    className="input-tool-btn"
    onClick={() => fileInputRef.current?.click()}
    title="Datei anhängen"
  >
    📎
  </button>
  
  <button
    className="input-tool-btn"
    onClick={() => setShowGifPicker(true)}
    title="GIF senden"
  >
    🎬
  </button>
  
  <VoiceMessageButton 
    client={client} 
    roomId={room.id} 
    onSend={() => {}}
  />
</div>

// At the end of ChatView, add:
{showGifPicker && (
  <GifPickerModal
    onSelect={async (gifUrl) => {
      try {
        await client.sendEvent(room.id, 'm.room.message', {
          msgtype: 'm.image',
          body: 'GIF',
          url: gifUrl,
          info: { mimetype: 'image/gif' }
        });
      } catch (e) {
        alert('Fehler: ' + e.message);
      }
    }}
    onClose={() => setShowGifPicker(false)}
  />
)}

*/

console.log('✅ Voice Messages & GIF Support loaded!');
