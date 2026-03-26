// ════════════════════════════════════════════════════════════════
// Message Scheduling Component
// ════════════════════════════════════════════════════════════════

// Schedule Message Modal
function ScheduleMessageModal({ onClose, onSchedule, messageText }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Get min datetime (now)
  const now = new Date();
  const minDate = now.toISOString().split('T')[0];
  const minTime = now.toTimeString().slice(0, 5);
  
  function handleSchedule() {
    if (!selectedDate || !selectedTime) {
      alert('Bitte Datum und Uhrzeit auswählen!');
      return;
    }
    
    const scheduledDateTime = new Date(`${selectedDate}T${selectedTime}`);
    
    if (scheduledDateTime <= now) {
      alert('Bitte wähle eine Zeit in der Zukunft!');
      return;
    }
    
    onSchedule(scheduledDateTime);
    onClose();
  }
  
  // Quick time presets
  function scheduleIn(minutes) {
    const future = new Date(now.getTime() + minutes * 60000);
    setSelectedDate(future.toISOString().split('T')[0]);
    setSelectedTime(future.toTimeString().slice(0, 5));
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        style={{ maxWidth: '450px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500' }}>
            ⏰ Nachricht planen
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {/* Message Preview */}
        <div style={{
          padding: '12px',
          background: 'var(--bg-hover)',
          borderRadius: '8px',
          marginBottom: '16px',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          maxHeight: '100px',
          overflow: 'auto'
        }}>
          {messageText}
        </div>
        
        {/* Quick Presets */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Schnellauswahl
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px'
          }}>
            <button
              className="btn-secondary"
              onClick={() => scheduleIn(30)}
              style={{ fontSize: '13px' }}
            >
              In 30 Min
            </button>
            <button
              className="btn-secondary"
              onClick={() => scheduleIn(60)}
              style={{ fontSize: '13px' }}
            >
              In 1 Std
            </button>
            <button
              className="btn-secondary"
              onClick={() => scheduleIn(120)}
              style={{ fontSize: '13px' }}
            >
              In 2 Std
            </button>
          </div>
        </div>
        
        {/* Date Picker */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Datum
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={minDate}
            style={{ width: '100%' }}
          />
        </div>
        
        {/* Time Picker */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Uhrzeit
          </label>
          <input
            type="time"
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            style={{ width: '100%' }}
          />
        </div>
        
        {/* Info */}
        {selectedDate && selectedTime && (
          <div style={{
            padding: '12px',
            background: 'rgba(var(--primary-rgb), 0.1)',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '13px',
            color: 'var(--text-primary)'
          }}>
            📅 Wird gesendet am: {new Date(`${selectedDate}T${selectedTime}`).toLocaleString('de-DE')}
          </div>
        )}
        
        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end'
        }}>
          <button className="btn-secondary" onClick={onClose}>
            Abbrechen
          </button>
          <button 
            className="btn-primary"
            onClick={handleSchedule}
            disabled={!selectedDate || !selectedTime}
          >
            ⏰ Planen
          </button>
        </div>
      </div>
    </div>
  );
}

// Scheduled Messages Manager
const ScheduledMessagesManager = {
  scheduledMessages: [],
  timers: new Map(),
  
  // Schedule a message
  schedule(message, scheduledTime, onSend) {
    const id = Date.now().toString();
    const delay = scheduledTime - new Date();
    
    if (delay <= 0) {
      onSend(message);
      return;
    }
    
    const scheduled = {
      id,
      message,
      scheduledTime,
      onSend
    };
    
    this.scheduledMessages.push(scheduled);
    
    // Set timer
    const timer = setTimeout(() => {
      onSend(message);
      this.remove(id);
      console.log('✅ Scheduled message sent:', message);
    }, delay);
    
    this.timers.set(id, timer);
    
    // Store in localStorage for persistence
    this.save();
    
    return id;
  },
  
  // Remove scheduled message
  remove(id) {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
    
    this.scheduledMessages = this.scheduledMessages.filter(m => m.id !== id);
    this.save();
  },
  
  // Get all scheduled messages
  getAll() {
    return this.scheduledMessages;
  },
  
  // Save to localStorage
  save() {
    try {
      const data = this.scheduledMessages.map(m => ({
        id: m.id,
        message: m.message,
        scheduledTime: m.scheduledTime.toISOString()
      }));
      localStorage.setItem('scheduledMessages', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save scheduled messages:', error);
    }
  },
  
  // Load from localStorage
  load(onSend) {
    try {
      const data = localStorage.getItem('scheduledMessages');
      if (!data) return;
      
      const messages = JSON.parse(data);
      messages.forEach(m => {
        const scheduledTime = new Date(m.scheduledTime);
        if (scheduledTime > new Date()) {
          this.schedule(m.message, scheduledTime, onSend);
        }
      });
    } catch (error) {
      console.error('Failed to load scheduled messages:', error);
    }
  }
};

// Scheduled Messages List Component
function ScheduledMessagesList({ onClose, onCancel }) {
  const [messages, setMessages] = useState(ScheduledMessagesManager.getAll());
  
  function handleCancel(id) {
    ScheduledMessagesManager.remove(id);
    setMessages(ScheduledMessagesManager.getAll());
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        style={{ maxWidth: '500px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500' }}>
            ⏰ Geplante Nachrichten
          </h2>
          <button className="btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        
        {messages.length === 0 ? (
          <div style={{
            padding: '32px',
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏰</div>
            <div>Keine geplanten Nachrichten</div>
          </div>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {messages.map(m => (
              <div
                key={m.id}
                style={{
                  padding: '12px',
                  background: 'var(--bg-hover)',
                  borderRadius: '8px',
                  marginBottom: '8px'
                }}
              >
                <div style={{
                  fontSize: '14px',
                  marginBottom: '8px',
                  color: 'var(--text-primary)'
                }}>
                  {m.message}
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '12px',
                  color: 'var(--text-secondary)'
                }}>
                  <span>📅 {m.scheduledTime.toLocaleString('de-DE')}</span>
                  <button
                    className="btn-secondary"
                    onClick={() => handleCancel(m.id)}
                    style={{ fontSize: '12px', padding: '4px 8px' }}
                  >
                    Abbrechen
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
