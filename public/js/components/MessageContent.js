// ════════════════════════════════════════════════════════════════
// Message Content Component - Markdown + Link Previews + Mentions
// ════════════════════════════════════════════════════════════════

// Message with Markdown + Link Previews
function MessageWithLinkPreviews({ content }) {
  const [linkPreviews, setLinkPreviews] = useState([]);
  
  // Extract URLs from content
  useEffect(() => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = content.match(urlRegex);
    
    if (urls && urls.length > 0) {
      // Fetch preview for first URL only (to avoid spam)
      fetchLinkPreview(urls[0]);
    }
  }, [content]);
  
  async function fetchLinkPreview(url) {
    try {
      // Use OpenGraph proxy (you can replace with your own service)
      const response = await fetch(`https://opengraph.io/api/1.1/site/${encodeURIComponent(url)}?app_id=demo`);
      const data = await response.json();
      
      if (data.hybridGraph) {
        setLinkPreviews([{
          url,
          title: data.hybridGraph.title,
          description: data.hybridGraph.description,
          image: data.hybridGraph.image
        }]);
      }
    } catch (error) {
      console.log('Link preview fetch failed:', error);
      // Silently fail - not critical
    }
  }
  
  return (
    <>
      {/* Rendered Markdown */}
      <div 
        className="message-text"
        dangerouslySetInnerHTML={{ 
          __html: MarkdownRenderer.render(content) 
        }}
        style={{
          wordBreak: 'break-word',
          overflowWrap: 'break-word'
        }}
      />
      
      {/* Link Previews */}
      {linkPreviews.map((preview, i) => (
        <LinkPreviewCard key={i} preview={preview} />
      ))}
    </>
  );
}

// Link Preview Card
function LinkPreviewCard({ preview }) {
  return (
    <a
      href={preview.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block',
        marginTop: '8px',
        padding: '12px',
        background: 'var(--bg-hover)',
        borderRadius: '8px',
        borderLeft: '3px solid var(--primary)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'var(--transition)'
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-hover)'}
    >
      {preview.image && (
        <img
          src={preview.image}
          alt={preview.title}
          style={{
            width: '100%',
            maxHeight: '200px',
            objectFit: 'cover',
            borderRadius: '4px',
            marginBottom: '8px'
          }}
        />
      )}
      
      {preview.title && (
        <div style={{
          fontWeight: '500',
          fontSize: '14px',
          marginBottom: '4px',
          color: 'var(--text-primary)'
        }}>
          {preview.title}
        </div>
      )}
      
      {preview.description && (
        <div style={{
          fontSize: '13px',
          color: 'var(--text-secondary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {preview.description}
        </div>
      )}
      
      <div style={{
        fontSize: '12px',
        color: 'var(--text-secondary)',
        marginTop: '4px'
      }}>
        🔗 {new URL(preview.url).hostname}
      </div>
    </a>
  );
}

// @Mentions Autocomplete
function MentionAutocomplete({ query, users, onSelect, onClose }) {
  const filteredUsers = users.filter(user =>
    user.displayName?.toLowerCase().includes(query.toLowerCase()) ||
    user.userId?.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);
  
  if (filteredUsers.length === 0) return null;
  
  return (
    <div style={{
      position: 'absolute',
      bottom: '100%',
      left: 0,
      right: 0,
      marginBottom: '8px',
      background: 'var(--bg-surface)',
      borderRadius: '12px',
      boxShadow: 'var(--shadow-lg)',
      maxHeight: '200px',
      overflowY: 'auto',
      zIndex: 100
    }}>
      {filteredUsers.map(user => (
        <div
          key={user.userId}
          onClick={() => onSelect(user)}
          style={{
            padding: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            borderBottom: '1px solid var(--border)',
            transition: 'var(--transition)'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            {user.displayName?.[0]?.toUpperCase() || '?'}
          </div>
          
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: '14px',
              fontWeight: '500',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {user.displayName || user.userId}
            </div>
            <div style={{
              fontSize: '12px',
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {user.userId}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
