// ════════════════════════════════════════════════════════════════
// Share Sheet Component - Mobile Native Share
// ════════════════════════════════════════════════════════════════

const ShareManager = {
  // Share a message
  async shareMessage(text) {
    if (!navigator.share) {
      // Fallback for desktop
      await navigator.clipboard.writeText(text);
      return 'clipboard';
    }
    
    try {
      await navigator.share({
        text: text
      });
      return 'shared';
    } catch (error) {
      if (error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fallback to clipboard
      await navigator.clipboard.writeText(text);
      return 'clipboard';
    }
  },
  
  // Share a file
  async shareFile(file, text) {
    if (!navigator.share || !navigator.canShare) {
      return 'not_supported';
    }
    
    const shareData = {
      files: [file],
      text: text
    };
    
    if (!navigator.canShare(shareData)) {
      return 'not_supported';
    }
    
    try {
      await navigator.share(shareData);
      return 'shared';
    } catch (error) {
      if (error.name === 'AbortError') {
        return 'cancelled';
      }
      return 'error';
    }
  },
  
  // Share a link
  async shareLink(url, title, text) {
    if (!navigator.share) {
      // Fallback for desktop
      await navigator.clipboard.writeText(url);
      return 'clipboard';
    }
    
    try {
      await navigator.share({
        title: title,
        text: text,
        url: url
      });
      return 'shared';
    } catch (error) {
      if (error.name === 'AbortError') {
        return 'cancelled';
      }
      await navigator.clipboard.writeText(url);
      return 'clipboard';
    }
  }
};

// Share Button Component
function ShareButton({ message, onShare }) {
  async function handleShare() {
    const result = await ShareManager.shareMessage(message.content.body);
    
    if (result === 'clipboard') {
      // Show toast instead of alert
      showToast('📋 In Zwischenablage kopiert');
    }
    
    if (onShare) {
      onShare(result);
    }
  }
  
  return (
    <button
      className="btn-icon"
      onClick={handleShare}
      title="Teilen"
      style={{
        fontSize: '16px',
        width: '32px',
        height: '32px'
      }}
    >
      📤
    </button>
  );
}

// Toast notification (instead of alert/popup)
function showToast(message, duration = 3000) {
  // Remove existing toast
  const existing = document.querySelector('.toast-notification');
  if (existing) {
    existing.remove();
  }
  
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--bg-surface);
    color: var(--text-primary);
    padding: 12px 24px;
    border-radius: 24px;
    box-shadow: var(--shadow-lg);
    font-size: 14px;
    z-index: 10000;
    animation: slideUp 0.3s ease-out;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideDown 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Add CSS for toast animations
if (!document.getElementById('toast-styles')) {
  const style = document.createElement('style');
  style.id = 'toast-styles';
  style.textContent = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translate(-50%, 20px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
    
    @keyframes slideDown {
      from {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      to {
        opacity: 0;
        transform: translate(-50%, 20px);
      }
    }
  `;
  document.head.appendChild(style);
}
