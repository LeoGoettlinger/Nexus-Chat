// ════════════════════════════════════════════════════════════════
// Swipe Gestures Component - Mobile Navigation
// ════════════════════════════════════════════════════════════════

function useSwipeGesture(onSwipeLeft, onSwipeRight, threshold = 50) {
  const touchStart = useRef({ x: 0, y: 0, time: 0 });
  const touchEnd = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    function handleTouchStart(e) {
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        time: Date.now()
      };
    }
    
    function handleTouchMove(e) {
      touchEnd.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
    }
    
    function handleTouchEnd() {
      const deltaX = touchEnd.current.x - touchStart.current.x;
      const deltaY = touchEnd.current.y - touchStart.current.y;
      const deltaTime = Date.now() - touchStart.current.time;
      
      // Check if horizontal swipe (not vertical scroll)
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Check if swipe was fast and long enough
        if (Math.abs(deltaX) > threshold && deltaTime < 300) {
          if (deltaX > 0 && onSwipeRight) {
            onSwipeRight();
          } else if (deltaX < 0 && onSwipeLeft) {
            onSwipeLeft();
          }
        }
      }
    }
    
    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
    
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight, threshold]);
}

// Message Swipe-to-Reply Component
function MessageSwipeToReply({ children, onReply, isOwn }) {
  const [swipeDistance, setSwipeDistance] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const touchStart = useRef(0);
  const maxSwipe = 80;
  
  function handleTouchStart(e) {
    touchStart.current = e.touches[0].clientX;
    setIsSwiping(true);
  }
  
  function handleTouchMove(e) {
    if (!isSwiping) return;
    
    const currentX = e.touches[0].clientX;
    let distance = currentX - touchStart.current;
    
    // Only allow swipe in correct direction (left for own, right for others)
    if (isOwn) {
      distance = Math.min(Math.max(distance, -maxSwipe), 0);
    } else {
      distance = Math.min(Math.max(distance, 0), maxSwipe);
    }
    
    setSwipeDistance(distance);
  }
  
  function handleTouchEnd() {
    if (Math.abs(swipeDistance) > maxSwipe * 0.6) {
      // Trigger reply
      if (onReply) {
        onReply();
        
        // Haptic feedback
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      }
    }
    
    // Reset
    setIsSwiping(false);
    setSwipeDistance(0);
  }
  
  return (
    <div
      style={{
        position: 'relative',
        transform: `translateX(${swipeDistance}px)`,
        transition: isSwiping ? 'none' : 'transform 0.3s ease'
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Reply Icon */}
      {Math.abs(swipeDistance) > 10 && (
        <div style={{
          position: 'absolute',
          top: '50%',
          [isOwn ? 'right' : 'left']: 0,
          transform: 'translateY(-50%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '20px',
          opacity: Math.min(Math.abs(swipeDistance) / maxSwipe, 1),
          transition: 'opacity 0.1s'
        }}>
          ↩️
        </div>
      )}
      
      {children}
    </div>
  );
}

// Haptic Feedback Utility
const HapticFeedback = {
  light: () => {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  },
  
  medium: () => {
    if (navigator.vibrate) {
      navigator.vibrate(20);
    }
  },
  
  heavy: () => {
    if (navigator.vibrate) {
      navigator.vibrate([50, 30, 50]);
    }
  },
  
  success: () => {
    if (navigator.vibrate) {
      navigator.vibrate([30, 20, 30]);
    }
  },
  
  error: () => {
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 100]);
    }
  }
};
