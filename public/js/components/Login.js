// ════════════════════════════════════════════════════════════════
// Login Component - FluffyChat Style
// ════════════════════════════════════════════════════════════════

function Login({ onLogin }) {
  const [homeserver, setHomeserver] = useState('https://matrix.org');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onLogin(homeserver, username, password);
    } catch (error) {
      setLoading(false);
    }
  }
  
  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon" style={{
            background: 'linear-gradient(135deg, #00C853, #5EFC82)',
            fontSize: '48px'
          }}>
            💬
          </div>
          <div className="login-logo-text" style={{color: 'var(--primary)'}}>
            NEXUS
          </div>
          <div className="login-logo-tagline">
            Mit NEXUS kannst du über verschiedene Messenger hinweg
            mit deinen Freunden chatten. Erfahre mehr dazu auf matrix.org
            oder tippe einfach auf "Fortfahren".
          </div>
        </div>
        
        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Anmelden mit</label>
            <input
              type="text"
              value={homeserver}
              onChange={(e) => setHomeserver(e.target.value)}
              placeholder="matrix.org"
              required
            />
          </div>
          
          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Anmelden...' : 'Fortfahren'}
          </button>
          
          <div 
            className="login-alternative"
            onClick={() => {
              const user = prompt('Matrix-ID (z.B. @user:matrix.org):');
              if (user) setUsername(user);
            }}
          >
            Mit Matrix-ID anmelden
          </div>
        </form>
      </div>
    </div>
  );
}
