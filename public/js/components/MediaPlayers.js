// ════════════════════════════════════════════════════════════════
// Media Players - Video & Audio
// ════════════════════════════════════════════════════════════════

// ─── Video Player ───
function VideoPlayer({ src, poster }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [showControls, setShowControls] = useState(true);
  
  function togglePlay() {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }
  
  function handleTimeUpdate() {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  }
  
  function handleLoadedMetadata() {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  }
  
  function handleSeek(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }
  
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  return (
    <div 
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '600px',
        borderRadius: '12px',
        overflow: 'hidden',
        background: '#000'
      }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        style={{
          width: '100%',
          display: 'block'
        }}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
      />
      
      {/* Controls Overlay */}
      {showControls && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
          padding: '20px 12px 12px',
          transition: 'opacity 0.3s'
        }}>
          {/* Progress Bar */}
          <div 
            style={{
              height: '4px',
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '2px',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onClick={handleSeek}
          >
            <div style={{
              height: '100%',
              width: `${(currentTime / duration) * 100}%`,
              background: 'var(--primary)',
              borderRadius: '2px',
              transition: 'width 0.1s linear'
            }} />
          </div>
          
          {/* Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: 'white'
          }}>
            <button
              onClick={togglePlay}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '24px',
                cursor: 'pointer',
                padding: '4px'
              }}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            
            <div style={{fontSize: '14px'}}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            
            <div style={{flex: 1}} />
            
            <button
              onClick={() => {
                if (videoRef.current) {
                  if (videoRef.current.requestFullscreen) {
                    videoRef.current.requestFullscreen();
                  }
                }
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '20px',
                cursor: 'pointer',
                padding: '4px'
              }}
              title="Fullscreen"
            >
              ⛶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Audio Player ───
function AudioPlayer({ src, title }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  function togglePlay() {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }
  
  function handleTimeUpdate() {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }
  
  function handleLoadedMetadata() {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  }
  
  function handleSeek(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const newTime = pos * duration;
    
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }
  
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      background: 'var(--bg-surface)',
      borderRadius: '12px',
      boxShadow: 'var(--shadow-sm)',
      maxWidth: '400px'
    }}>
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      
      <button
        onClick={togglePlay}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--primary)',
          border: 'none',
          color: 'white',
          fontSize: '20px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>
      
      <div style={{flex: 1, minWidth: 0}}>
        {title && (
          <div style={{
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {title}
          </div>
        )}
        
        <div 
          style={{
            height: '4px',
            background: 'var(--border)',
            borderRadius: '2px',
            cursor: 'pointer',
            marginBottom: '4px'
          }}
          onClick={handleSeek}
        >
          <div style={{
            height: '100%',
            width: `${(currentTime / duration) * 100}%`,
            background: 'var(--primary)',
            borderRadius: '2px',
            transition: 'width 0.1s linear'
          }} />
        </div>
        
        <div style={{
          fontSize: '12px',
          color: 'var(--text-secondary)',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
