// ════════════════════════════════════════════════════════════════
// Pull-to-Refresh Component for Mobile
// ════════════════════════════════════════════════════════════════

function usePullToRefresh(onRefresh) {
  const [isPulling, setIsPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const startY = useRef(0);
  const currentY = useRef(0);
  const threshold = 80; // Pull distance needed to trigger refresh
  
  useEffect(() => {
    let isEnabled = false;
    
    function handleTouchStart(e) {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      // Only enable if at top of page
      if (scrollTop === 0) {
        isEnabled = true;
        startY.current = e.touches[0].pageY;
      }
    }
    
    function handleTouchMove(e) {
      if (!isEnabled) return;
      
      currentY.current = e.touches[0].pageY;
      const distance = currentY.current - startY.current;
      
      // Only pull down (positive distance)
      if (distance > 0) {
        setPullDistance(Math.min(distance, threshold * 1.5));
        setIsPulling(true);
        
        // Prevent default scrolling while pulling
        if (distance > 10) {
          e.preventDefault();
        }
      }
    }
    
    function handleTouchEnd() {
      if (!isEnabled || !isPulling) return;
      
      isEnabled = false;
      
      // Trigger refresh if pulled far enough
      if (pullDistance >= threshold) {
        if (onRefresh) {
          onRefresh();
        }
      }
      
      // Reset
      setTimeout(() => {
        setIsPulling(false);
        setPullDistance(0);
      }, 300);
    }
    
    // Add event listeners
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
    
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onRefresh, isPulling, pullDistance]);
  
  return { isPulling, pullDistance, threshold };
}

// Pull-to-Refresh Indicator Component
function PullToRefreshIndicator({ isPulling, pullDistance, threshold }) {
  if (!isPulling) return null;
  
  const progress = Math.min(pullDistance / threshold, 1);
  const isReady = pullDistance >= threshold;
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: `${pullDistance}px`,
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      paddingBottom: '10px',
      background: `linear-gradient(to bottom, var(--bg-primary), transparent)`,
      zIndex: 999,
      transition: isPulling ? 'none' : 'height 0.3s ease',
      pointerEvents: 'none'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'var(--bg-surface)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `rotate(${progress * 360}deg)`,
        transition: 'transform 0.2s ease',
        color: isReady ? 'var(--primary)' : 'var(--text-secondary)'
      }}>
        {isReady ? '✓' : '↓'}
      </div>
    </div>
  );
}
