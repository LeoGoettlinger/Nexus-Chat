// ════════════════════════════════════════════════════════════════
// Haptic Feedback Utility
// ════════════════════════════════════════════════════════════════

const Haptics = {
  // Check if haptics are supported
  isSupported() {
    return 'vibrate' in navigator;
  },
  
  // Light tap (button press)
  light() {
    if (this.isSupported()) {
      navigator.vibrate(10);
    }
  },
  
  // Medium tap (selection, toggle)
  medium() {
    if (this.isSupported()) {
      navigator.vibrate(20);
    }
  },
  
  // Heavy tap (important action)
  heavy() {
    if (this.isSupported()) {
      navigator.vibrate(30);
    }
  },
  
  // Success pattern
  success() {
    if (this.isSupported()) {
      navigator.vibrate([10, 50, 10]);
    }
  },
  
  // Error pattern
  error() {
    if (this.isSupported()) {
      navigator.vibrate([30, 50, 30, 50, 30]);
    }
  },
  
  // Notification pattern
  notification() {
    if (this.isSupported()) {
      navigator.vibrate([20, 100, 20]);
    }
  },
  
  // Selection changed (iOS-style)
  selectionChanged() {
    if (this.isSupported()) {
      navigator.vibrate(5);
    }
  },
  
  // Impact (drag, pull)
  impact() {
    if (this.isSupported()) {
      navigator.vibrate(15);
    }
  }
};

// React Hook for Haptic Feedback
function useHaptic() {
  return {
    light: () => Haptics.light(),
    medium: () => Haptics.medium(),
    heavy: () => Haptics.heavy(),
    success: () => Haptics.success(),
    error: () => Haptics.error(),
    notification: () => Haptics.notification(),
    selectionChanged: () => Haptics.selectionChanged(),
    impact: () => Haptics.impact(),
    isSupported: Haptics.isSupported()
  };
}

// Haptic Button Component
function HapticButton({ onClick, haptic = 'light', children, ...props }) {
  const handleClick = (e) => {
    Haptics[haptic]?.();
    if (onClick) {
      onClick(e);
    }
  };
  
  return (
    <button {...props} onClick={handleClick}>
      {children}
    </button>
  );
}
