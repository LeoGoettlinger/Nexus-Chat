// ════════════════════════════════════════════════════════════════
// Link Preview Component
// ════════════════════════════════════════════════════════════════

function LinkPreview({ url }) {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  
  useEffect(() => {
    loadPreview();
  }, [url]);
  
  async function loadPreview() {
    try {
      // Extract domain
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace('www.', '');
      
      // Check for known services
      const preview = detectKnownService(url);
      
      if (preview) {
        setPreview(preview);
        setLoading(false);
      } else {
        // Generic preview
        setPreview({
          title: domain,
          description: url,
          domain: domain,
          icon: `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
        });
        setLoading(false);
      }
    } catch (err) {
      setError(true);
      setLoading(false);
    }
  }
  
  function detectKnownService(url) {
    const urlLower = url.toLowerCase();
    
    // YouTube
    if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) {
      const videoId = extractYouTubeId(url);
      if (videoId) {
        return {
          title: 'YouTube Video',
          description: 'Klicken zum Ansehen',
          domain: 'youtube.com',
          image: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
          icon: '▶️',
          type: 'video'
        };
      }
    }
    
    // Twitter/X
    if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) {
      return {
        title: 'Twitter/X Post',
        description: 'Klicken zum Öffnen',
        domain: 'x.com',
        icon: '🐦',
        type: 'social'
      };
    }
    
    // GitHub
    if (urlLower.includes('github.com')) {
      return {
        title: 'GitHub Repository',
        description: url.split('github.com/')[1] || '',
        domain: 'github.com',
        icon: '📦',
        type: 'code'
      };
    }
    
    // Spotify
    if (urlLower.includes('spotify.com')) {
      return {
        title: 'Spotify',
        description: 'Musik abspielen',
        domain: 'spotify.com',
        icon: '🎵',
        type: 'music'
      };
    }
    
    return null;
  }
  
  function extractYouTubeId(url) {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
      /youtube\.com\/embed\/([^&\n?#]+)/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    
    return null;
  }
  
  if (loading) {
    return (
      <div style={{
        padding: '12px',
        background: 'var(--bg-hover)',
        borderRadius: '8px',
        marginTop: '8px'
      }}>
        <div className="spinner" style={{ width: '16px', height: '16px' }} />
      </div>
    );
  }
  
  if (error || !preview) {
    return null;
  }
  
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block',
        marginTop: '8px',
        padding: '12px',
        background: 'var(--bg-hover)',
        borderRadius: '8px',
        border: '1px solid var(--border)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'var(--transition)',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-hover)'}
    >
      <div style={{ display: 'flex', gap: '12px' }}>
        {/* Thumbnail/Icon */}
        {preview.image ? (
          <img
            src={preview.image}
            alt=""
            style={{
              width: '80px',
              height: '60px',
              objectFit: 'cover',
              borderRadius: '4px',
              flexShrink: 0
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : preview.icon && (
          <div style={{
            width: '48px',
            height: '48px',
            background: 'var(--primary)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            flexShrink: 0
          }}>
            {preview.icon}
          </div>
        )}
        
        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontWeight: '500',
            fontSize: '14px',
            marginBottom: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {preview.title}
          </div>
          
          {preview.description && (
            <div style={{
              fontSize: '13px',
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              marginBottom: '4px'
            }}>
              {preview.description}
            </div>
          )}
          
          <div style={{
            fontSize: '12px',
            color: 'var(--text-secondary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            🔗 {preview.domain}
          </div>
        </div>
      </div>
    </a>
  );
}

// Detect and render links in message
function MessageWithLinkPreviews({ content }) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = content.match(urlRegex) || [];
  
  // Only show preview for first URL
  const previewUrl = urls[0];
  
  return (
    <div>
      <MarkdownMessage content={content} />
      {previewUrl && <LinkPreview url={previewUrl} />}
    </div>
  );
}
