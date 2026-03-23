// ════════════════════════════════════════════════════════════════
// RoomCreationDialog Component
// ════════════════════════════════════════════════════════════════

function RoomCreationDialog({ client, onClose, onRoomCreated }) {
  const [roomName, setRoomName] = useState('');
  const [roomTopic, setRoomTopic] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [isEncrypted, setIsEncrypted] = useState(true);
  const [inviteUsers, setInviteUsers] = useState('');
  const [creating, setCreating] = useState(false);
  
  async function handleCreate() {
    if (!roomName.trim()) {
      alert('Bitte gib einen Raum-Namen ein!');
      return;
    }
    
    setCreating(true);
    
    try {
      const roomOptions = {
        name: roomName.trim(),
        topic: roomTopic.trim() || undefined,
        visibility: isPublic ? 'public' : 'private',
        preset: isPublic ? 'public_chat' : 'private_chat',
        initial_state: []
      };
      
      // Add encryption if enabled
      if (isEncrypted && !isPublic) {
        roomOptions.initial_state.push({
          type: 'm.room.encryption',
          state_key: '',
          content: {
            algorithm: 'm.megolm.v1.aes-sha2'
          }
        });
      }
      
      // Parse invite list
      const invites = inviteUsers
        .split(/[,\n]/)
        .map(u => u.trim())
        .filter(u => u.length > 0);
      
      if (invites.length > 0) {
        roomOptions.invite = invites;
      }
      
      // Create room
      const result = await client.createRoom(roomOptions);
      
      console.log('Room created:', result.room_id);
      
      if (onRoomCreated) {
        onRoomCreated(result.room_id);
      }
      
      onClose();
      
    } catch (error) {
      console.error('Room creation failed:', error);
      alert('Raum konnte nicht erstellt werden: ' + error.message);
      setCreating(false);
    }
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '500px' }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500' }}>
            Neuen Raum erstellen
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {/* Room Name */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Raum-Name *
          </label>
          <input
            type="text"
            placeholder="z.B. Team-Chat, Familie, Projekt..."
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            autoFocus
            disabled={creating}
          />
        </div>
        
        {/* Room Topic */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Thema (optional)
          </label>
          <input
            type="text"
            placeholder="Worum geht es in diesem Raum?"
            value={roomTopic}
            onChange={(e) => setRoomTopic(e.target.value)}
            disabled={creating}
          />
        </div>
        
        {/* Public/Private */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            padding: '12px',
            borderRadius: '8px',
            background: 'var(--bg-hover)',
            transition: 'var(--transition)'
          }}>
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              disabled={creating}
              style={{ cursor: 'pointer' }}
            />
            <div>
              <div style={{ fontWeight: '500', fontSize: '14px' }}>
                Öffentlicher Raum
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Jeder kann den Raum finden und beitreten
              </div>
            </div>
          </label>
        </div>
        
        {/* Encryption */}
        {!isPublic && (
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              padding: '12px',
              borderRadius: '8px',
              background: 'var(--bg-hover)',
              transition: 'var(--transition)'
            }}>
              <input
                type="checkbox"
                checked={isEncrypted}
                onChange={(e) => setIsEncrypted(e.target.checked)}
                disabled={creating}
                style={{ cursor: 'pointer' }}
              />
              <div>
                <div style={{ fontWeight: '500', fontSize: '14px' }}>
                  🔒 Ende-zu-Ende-Verschlüsselung
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  Empfohlen für private Räume
                </div>
              </div>
            </label>
          </div>
        )}
        
        {/* Invite Users */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Benutzer einladen (optional)
          </label>
          <textarea
            placeholder="@user:matrix.org, @friend:server.com"
            value={inviteUsers}
            onChange={(e) => setInviteUsers(e.target.value)}
            disabled={creating}
            rows={3}
            style={{ resize: 'vertical' }}
          />
          <div style={{
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginTop: '4px'
          }}>
            Matrix-IDs durch Komma oder neue Zeile trennen
          </div>
        </div>
        
        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end'
        }}>
          <button
            className="btn-secondary"
            onClick={onClose}
            disabled={creating}
          >
            Abbrechen
          </button>
          <button
            className="btn-primary"
            onClick={handleCreate}
            disabled={creating || !roomName.trim()}
          >
            {creating ? (
              <>
                <span className="spinner" style={{ width: '16px', height: '16px' }} />
                Erstelle...
              </>
            ) : (
              '✓ Raum erstellen'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
