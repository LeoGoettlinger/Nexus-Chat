// ════════════════════════════════════════════════════════════════
// ChatList Component - With Tabs & Search
// ════════════════════════════════════════════════════════════════

function ChatList({ rooms, activeRoom, onSelectRoom, onOpenSettings, onRefresh, isMobile }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pull-to-Refresh for mobile
  const { isPulling, pullDistance, threshold } = usePullToRefresh(() => {
    if (onRefresh) {
      onRefresh();
    }
  });
  
  // Filter rooms based on active tab
  const filteredRooms = rooms.filter(room => {
    // Search filter
    if (searchQuery) {
      const name = room.name?.toLowerCase() || '';
      const query = searchQuery.toLowerCase();
      if (!name.includes(query)) return false;
    }
    
    // Tab filter
    if (activeTab === 'groups') {
      return room.getJoinedMemberCount() > 2;
    }
    if (activeTab === 'unread') {
      return room.getUnreadNotificationCount() > 0;
    }
    return true; // 'all'
  });
  
  return (
    <div className="chat-list-container">
      {/* Pull-to-Refresh Indicator */}
      <PullToRefreshIndicator 
        isPulling={isPulling}
        pullDistance={pullDistance}
        threshold={threshold}
      />
      
      {/* Header with Settings */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{
          fontSize: '20px',
          fontWeight: '700',
          color: 'var(--primary)'
        }}>
          NEXUS
        </div>
        <button className="btn-icon" onClick={onOpenSettings}>
          ⚙️
        </button>
      </div>
      
      {/* Search Bar */}
      <div className="chat-list-search">
        <input
          type="text"
          placeholder="Suche nach #Chats, @Nutzer ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      {/* Tabs */}
      <div className="chat-list-tabs">
        <button
          className={`chat-list-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          Alle
        </button>
        <button
          className={`chat-list-tab ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          Gruppen
        </button>
        <button
          className={`chat-list-tab ${activeTab === 'unread' ? 'active' : ''}`}
          onClick={() => setActiveTab('unread')}
        >
          Ungelesen
        </button>
      </div>
      
      {/* Room List */}
      <div className="chat-list-items">
        {filteredRooms.length === 0 ? (
          <div style={{
            padding: '32px',
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}>
            {searchQuery ? 'Keine Chats gefunden' : 'Keine Chats vorhanden'}
          </div>
        ) : (
          filteredRooms.map(room => (
            <ChatListItem
              key={room.roomId}
              room={room}
              active={activeRoom?.roomId === room.roomId}
              onClick={() => onSelectRoom(room)}
            />
          ))
        )}
      </div>
    </div>
  );
}

// ─── Chat List Item ───
function ChatListItem({ room, active, onClick }) {
  const name = room.name || 'Unbenannter Chat';
  const lastEvent = room.timeline[room.timeline.length - 1];
  const preview = lastEvent?.getContent()?.body || 'Noch keine Nachrichten';
  const unread = room.getUnreadNotificationCount();
  const timestamp = lastEvent?.getTs();
  
  function formatTime(ts) {
    if (!ts) return '';
    const date = new Date(ts);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 86400000) { // Today
      return date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    } else if (diff < 604800000) { // This week
      return date.toLocaleDateString('de-DE', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
    }
  }
  
  return (
    <div
      className={`chat-list-item ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="avatar">
        {name[0]?.toUpperCase()}
      </div>
      
      <div className="chat-list-item-info">
        <div className="chat-list-item-top">
          <div className="chat-list-item-name">{name}</div>
          <div className="chat-list-item-time">{formatTime(timestamp)}</div>
        </div>
        <div className="chat-list-item-preview">{preview}</div>
      </div>
      
      {unread > 0 && (
        <div className="chat-list-item-unread">
          <div className="badge">{unread}</div>
        </div>
      )}
    </div>
  );
}
