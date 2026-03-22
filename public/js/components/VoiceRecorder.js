// ════════════════════════════════════════════════════════════════
// VoiceRecorder Component - With MediaRecorder API
// ════════════════════════════════════════════════════════════════

function VoiceRecorder({ onStop, onCancel }) {
  const [duration, setDuration] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const intervalRef = useRef(null);
  
  useEffect(() => {
    startRecording();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);
  
  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach(track => track.stop());
        onStop(blob);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      // Duration counter
      intervalRef.current = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Microphone access denied:', error);
      alert('Mikrofon-Zugriff verweigert!');
      onCancel();
    }
  }
  
  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }
  
  function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  return (
    <div className="voice-recorder">
      <div className="voice-recording-indicator">
        <div className="voice-recording-dot" />
        <span className="voice-recording-duration">
          {formatDuration(duration)}
        </span>
      </div>
      
      <div style={{display: 'flex', gap: '8px'}}>
        <button
          className="btn-secondary"
          style={{padding: '8px 16px', borderRadius: '20px'}}
          onClick={stopRecording}
        >
          ⬆️ Senden
        </button>
        
        <button
          className="btn-icon"
          onClick={() => {
            stopRecording();
            onCancel();
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
