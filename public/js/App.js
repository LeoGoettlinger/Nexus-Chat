// ════════════════════════════════════════════════════════════════
// NEXUS - Main App Component
// Complete FluffyChat clone with all features
// ════════════════════════════════════════════════════════════════

const { useState, useEffect, useRef } = React;

function App() {
  // ─── State Management ───
  const [loggedIn, setLoggedIn] = useState(false);
  const [client, setClient] = useState(null);
  const [userId, setUserId] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  
  // ─── UI State ───
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showRoomCreation, setShowRoomCreation] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  // ─── Theme State (IMPORTANT!) ───
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  
  const [primaryColor, setPrimaryColor] = useState(() => {
    return localStorage.getItem('primaryColor') || 'green';
  });
  
  const [fontSize, setFontSize] = useState(() => {
    return parseInt(localStorage.getItem('fontSize')) || 16;
  });
  
  // ─── Notification Manager ───
  const notificationManager = NotificationManager();
  
  // Request notification permission on mount
  useEffect(() => {
    if (loggedIn && notificationManager.isSupported && notificationManager.permission === 'default') {
      // Ask for permission after 2 seconds
      setTimeout(() => {
        if (confirm('Möchtest du Benachrichtigungen für neue Nachrichten aktivieren?')) {
          notificationManager.requestPermission();
        }
      }, 2000);
    }
  }, [loggedIn]);
  
  // ─── Theme Colors ───
  const COLORS = {
    green: {
      primary: '#00C853',
      light: '#5EFC82',
      dark: '#009624',
      name: 'Grün'
    },
    orange: {
      primary: '#FF9800',
      light: '#FFB74D',
      dark: '#F57C00',
      name: 'Orange'
    },
    purple: {
      primary: '#7C4DFF',
      light: '#B47CFF',
      dark: '#3F1DCB',
      name: 'Lila (FluffyChat Original)'
    },
    blue: {
      primary: '#2196F3',
      light: '#64B5F6',
      dark: '#1976D2',
      name: 'Blau'
    },
    red: {
      primary: '#F44336',
      light: '#E57373',
      dark: '#D32F2F',
      name: 'Rot'
    },
    pink: {
      primary: '#E91E63',
      light: '#F48FB1',
      dark: '#C2185B',
      name: 'Pink'
    },
    teal: {
      primary: '#009688',
      light: '#4DB6AC',
      dark: '#00796B',
      name: 'Türkis'
    },
    indigo: {
      primary: '#3F51B5',
      light: '#7986CB',
      dark: '#303F9F',
      name: 'Indigo'
    }
  };
  
  // ─── Apply Theme ───
  useEffect(() => {
    // Apply theme attribute
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Apply primary color
    const color = COLORS[primaryColor];
    if (color) {
      document.documentElement.style.setProperty('--primary', color.primary);
      document.documentElement.style.setProperty('--primary-light', color.light);
      document.documentElement.style.setProperty('--primary-dark', color.dark);
      
      // Update RGB for alpha values
      const rgb = hexToRgb(color.primary);
      document.documentElement.style.setProperty('--primary-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    }
    localStorage.setItem('primaryColor', primaryColor);
    
    // Apply font size
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem('fontSize', fontSize);
  }, [theme, primaryColor, fontSize]);
  
  // ─── Helper: Hex to RGB ───
  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 200, b: 83 };
  }
  
  // ─── Handle Window Resize ───
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // ─── Login Handler ───
  async function handleLogin(homeserver, username, password) {
    try {
      // Check if Matrix SDK is loaded
      if (!window.matrixcs) {
        throw new Error('Matrix SDK nicht geladen. Bitte Seite neu laden.');
      }
      
      // Create client
      const matrixClient = window.matrixcs.createClient({
        baseUrl: homeserver
      });
      
      // Try login
      let loginResponse;
      try {
        loginResponse = await matrixClient.loginWithPassword(username, password);
      } catch (loginError) {
        // If password login fails, try different auth methods
        console.error('Password login failed:', loginError);
        throw new Error('Login fehlgeschlagen. Bitte Benutzername und Passwort prüfen.');
      }
      
      // Create new client with access token
      const authenticatedClient = window.matrixcs.createClient({
        baseUrl: homeserver,
        accessToken: loginResponse.access_token,
        userId: loginResponse.user_id
      });
      
      // Start client
      await authenticatedClient.startClient({ 
        initialSyncLimit: 20,
        lazyLoadMembers: true
      });
      
      setClient(authenticatedClient);
      setUserId(loginResponse.user_id);
      setDisplayName(loginResponse.user_id.split(':')[0].replace('@', ''));
      setLoggedIn(true);
      
      // Initialize E2EE
      try {
        const e2eeInitialized = await E2EEManager.initialize(authenticatedClient);
        if (e2eeInitialized) {
          console.log('✅ E2EE ready');
          await E2EEManager.setupDeviceVerification(authenticatedClient);
        }
      } catch (error) {
        console.log('E2EE setup skipped:', error.message);
        // Not critical - continue without E2EE
      }
      
      // Listen to events
      authenticatedClient.on('Room.timeline', handleNewMessage);
      authenticatedClient.on('sync', handleSync);
      authenticatedClient.on('Room', handleNewRoom);
      
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login fehlgeschlagen: ' + error.message);
      throw error;
    }
  }
  
  // ─── New Room Handler ───
  function handleNewRoom(room) {
    console.log('New room:', room.name);
    // Refresh room list
    if (client) {
      const allRooms = client.getRooms();
      setRooms(allRooms);
    }
  }
  
  // ─── Sync Handler ───
  function handleSync(state) {
    if (state === 'PREPARED' && client) {
      const allRooms = client.getRooms();
      setRooms(allRooms);
    }
  }
  
  // ─── New Message Handler ───
  function handleNewMessage(event, room) {
    if (activeRoom && room.roomId === activeRoom.roomId) {
      loadMessages(room);
    }
    
    // Send notification if not in active room
    if ((!activeRoom || room.roomId !== activeRoom.roomId) && notificationManager) {
      const content = event.getContent();
      const sender = event.getSender();
      if (content.body && sender !== userId) {
        notificationManager.sendNotification(
          room.name || 'Neue Nachricht',
          `${sender}: ${content.body}`,
          null
        );
      }
    }
  }
  
  // ─── Load Messages ───
  function loadMessages(room) {
    const timeline = room.getLiveTimeline();
    const events = timeline.getEvents();
    
    const messageEvents = events
      .filter(e => e.getType() === 'm.room.message')
      .map(e => ({
        id: e.getId(),
        sender: e.getSender(),
        content: e.getContent(),
        timestamp: e.getTs(),
        event: e
      }));
    
    setMessages(messageEvents);
  }
  
  // ─── Select Room ───
  function selectRoom(room) {
    setActiveRoom(room);
    loadMessages(room);
    if (isMobile) {
      setShowSidebar(false);
    }
  }
  
  // ─── Send Message ───
  async function sendMessage(text) {
    if (!activeRoom || !text.trim()) return;
    
    try {
      await client.sendTextMessage(activeRoom.roomId, text);
    } catch (error) {
      console.error('Send failed:', error);
    }
  }
  
  // ─── Room Created Handler ───
  function handleRoomCreated(roomId) {
    console.log('Room created successfully:', roomId);
    // Refresh rooms list
    if (client) {
      const allRooms = client.getRooms();
      setRooms(allRooms);
      
      // Find and select the new room
      const newRoom = allRooms.find(r => r.roomId === roomId);
      if (newRoom) {
        setActiveRoom(newRoom);
      }
    }
  }
  
  // ─── Refresh Rooms ───
  function handleRefresh() {
    if (client) {
      // Force sync
      client.stopClient();
      client.startClient({ initialSyncLimit: 20 });
      
      // Update rooms list
      setTimeout(() => {
        const allRooms = client.getRooms();
        setRooms(allRooms);
      }, 1000);
    }
  }
  
  // ─── Render ───
  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }
  
  return (
    <div className="app-container">
      {/* Settings Sidebar */}
      {showSettings && (
        <Settings
          theme={theme}
          setTheme={setTheme}
          primaryColor={primaryColor}
          setPrimaryColor={setPrimaryColor}
          fontSize={fontSize}
          setFontSize={setFontSize}
          colors={COLORS}
          onClose={() => setShowSettings(false)}
          displayName={displayName}
          userId={userId}
          client={client}
        />
      )}
      
      {/* Room Creation Dialog */}
      {showRoomCreation && client && (
        <RoomCreationDialog
          client={client}
          onClose={() => setShowRoomCreation(false)}
          onRoomCreated={handleRoomCreated}
        />
      )}
      
      <div className="app-main">
        {/* Chat List */}
        <ChatList
          rooms={rooms}
          activeRoom={activeRoom}
          onSelectRoom={selectRoom}
          onOpenSettings={() => setShowSettings(true)}
          onRefresh={handleRefresh}
          isMobile={isMobile}
        />
        
        {/* Chat View */}
        {activeRoom ? (
          <ChatView
            room={activeRoom}
            messages={messages}
            onSendMessage={sendMessage}
            client={client}
          />
        ) : (
          <div className="flex-center" style={{flex: 1, color: 'var(--text-secondary)'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '48px', marginBottom: '16px'}}>💬</div>
              <div>Wähle einen Chat aus, um zu beginnen</div>
            </div>
          </div>
        )}
      </div>
      
      {/* FAB Button */}
      <FAB onClick={() => setShowRoomCreation(true)} />
    </div>
  );
}
