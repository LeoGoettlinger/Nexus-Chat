// ════════════════════════════════════════════════════════════════
// ImageViewer (Lightbox) Component
// ════════════════════════════════════════════════════════════════

function ImageViewer({ imageUrl, onClose }) {
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  
  // Handle keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setZoom(z => Math.min(z + 0.2, 3));
      } else if (e.key === '-') {
        setZoom(z => Math.max(z - 0.2, 0.5));
      } else if (e.key === '0') {
        setZoom(1);
        setPosition({ x: 0, y: 0 });
      }
    }
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
  
  function handleMouseDown(e) {
    if (zoom > 1) {
      setIsDragging(true);
      startPos.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y
      };
    }
  }
  
  function handleMouseMove(e) {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - startPos.current.x,
        y: e.clientY - startPos.current.y
      });
    }
  }
  
  function handleMouseUp() {
    setIsDragging(false);
  }
  
  return (
    <div 
      className="modal-overlay"
      style={{
        background: 'rgba(0, 0, 0, 0.95)',
        cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
      }}
      onClick={onClose}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Controls */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        display: 'flex',
        gap: '12px',
        zIndex: 1001
      }}>
        <button
          className="btn-icon"
          style={{
            background: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            width: '44px',
            height: '44px'
          }}
          onClick={(e) => {
            e.stopPropagation();
            setZoom(z => Math.max(z - 0.2, 0.5));
          }}
          title="Zoom out (-))"
        >
          −
        </button>
        <button
          className="btn-icon"
          style={{
            background: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            width: '44px',
            height: '44px'
          }}
          onClick={(e) => {
            e.stopPropagation();
            setZoom(1);
            setPosition({ x: 0, y: 0 });
          }}
          title="Reset (0)"
        >
          {(zoom * 100).toFixed(0)}%
        </button>
        <button
          className="btn-icon"
          style={{
            background: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            width: '44px',
            height: '44px'
          }}
          onClick={(e) => {
            e.stopPropagation();
            setZoom(z => Math.min(z + 0.2, 3));
          }}
          title="Zoom in (+)"
        >
          +
        </button>
        <button
          className="btn-icon"
          style={{
            background: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            width: '44px',
            height: '44px'
          }}
          onClick={onClose}
          title="Close (Esc)"
        >
          ✕
        </button>
      </div>
      
      {/* Image */}
      <img
        src={imageUrl}
        alt="Full size"
        style={{
          maxWidth: zoom > 1 ? 'none' : '90vw',
          maxHeight: zoom > 1 ? 'none' : '90vh',
          transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
          transition: isDragging ? 'none' : 'transform 0.2s ease',
          cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
          userSelect: 'none',
          pointerEvents: zoom > 1 ? 'auto' : 'none'
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={handleMouseDown}
        draggable={false}
      />
      
      {/* Hint */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '8px',
        fontSize: '14px',
        pointerEvents: 'none'
      }}>
        +/- Zoom • 0 Reset • Esc Close • Click zum Schließen
      </div>
    </div>
  );
}
