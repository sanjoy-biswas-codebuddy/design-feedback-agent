import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Upload, Sparkles, Image as ImageIcon, Link2, CheckCircle2 } from 'lucide-react';

export default function ChatPanel({ session, onUpdateSession, isAnalyzing }) {
  const [inputValue, setInputValue] = useState('');
  const [setupForm, setSetupForm] = useState(
    session?.settings || {
      primaryColor: '#6366f1',
      secondaryColor: '#818cf8',
      buttonColor: '#4f46e5',
      iconColor: '#64748b',
      fontFamily: 'Outfit',
      spellCheck: true,
      alignmentCheck: false,
    }
  );
  
  const messagesEndRef = useRef(null);
  
  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session?.chatMessages]);

  const handleSetupSubmit = () => {
    onUpdateSession({
      ...session,
      settings: setupForm,
      status: 'chat',
      chatMessages: [
        ...(session.chatMessages || []),
        { id: `msg-${Date.now()}`, sender: 'user', type: 'setup-submit', text: 'Style guide configured.' },
        { id: `msg-${Date.now()+1}`, sender: 'ai', type: 'text', text: 'Great! Configuration saved. You can now upload a screenshot or paste a Figma link here for review.' },
      ]
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const newFileId = `file-${Date.now()}`;
      onUpdateSession({
        ...session,
        files: [
          ...(session.files || []),
          { id: newFileId, url: event.target.result, name: file.name, feedback: [], grammarAudit: [], isAnalyzing: true }
        ],
        chatMessages: [
          ...(session.chatMessages || []),
          { id: `msg-${Date.now()}`, sender: 'user', type: 'file-upload', text: `Uploaded ${file.name}`, fileId: newFileId }
        ]
      }, newFileId); // pass activeFileId back
    };
    reader.readAsDataURL(file);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    // Check if it's a figma link
    if (inputValue.includes('figma.com/')) {
        const newFileId = `file-${Date.now()}`;
        onUpdateSession({
          ...session,
          files: [
            ...(session.files || []),
            { id: newFileId, url: '/demo-design.png', name: 'Figma Import', feedback: [], grammarAudit: [], isAnalyzing: true }
          ],
          chatMessages: [
            ...(session.chatMessages || []),
            { id: `msg-${Date.now()}`, sender: 'user', type: 'file-upload', text: `Imported Figma Link`, fileId: newFileId }
          ]
        }, newFileId);
    } else {
        onUpdateSession({
          ...session,
          chatMessages: [
            ...(session.chatMessages || []),
            { id: `msg-${Date.now()}`, sender: 'user', type: 'text', text: inputValue }
          ]
        });
    }
    setInputValue('');
  };

  if (!session) return (
    <div style={{ width: 420, height: '100%', background: '#0a0a14', borderLeft: '1px solid rgba(99,102,241,0.08)', flexShrink: 0 }} />
  );

  const isSetupActive = session.status === 'setup';

  return (
    <div style={{
      width: 420, height: '100%', display: 'flex', flexDirection: 'column',
      borderLeft: '1px solid rgba(99,102,241,0.08)',
      background: 'linear-gradient(180deg, #0c0c18 0%, #0a0a14 100%)',
      flexShrink: 0, position: 'relative', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '24px 24px', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>Project Chat</h2>
        <p style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Configure style guide and upload designs.</p>
      </div>

      {/* Chat Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        {(session.chatMessages || []).map((msg) => (
          <div key={msg.id} style={{ display: 'flex', gap: 12, flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
            {/* Avatar */}
            {msg.sender === 'ai' ? (
              <div style={{
                width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sparkles size={16} color="white" />
              </div>
            ) : (
                <div style={{
                    width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                    background: 'rgba(99, 102, 241, 0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#818cf8', fontSize: 13, fontWeight: 'bold'
                  }}>
                    U
                </div>
            )}
            
            <div style={{ flex: 1, maxWidth: '85%' }}>
                {msg.type === 'text' && (
                    <div style={{
                        background: msg.sender === 'user' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(20, 20, 40, 0.8)',
                        border: '1px solid rgba(99,102,241,0.08)',
                        padding: '12px 16px', borderRadius: 16,
                        borderTopRightRadius: msg.sender === 'user' ? 4 : 16,
                        borderTopLeftRadius: msg.sender === 'ai' ? 4 : 16,
                        color: '#e2e8f0', fontSize: 14, lineHeight: 1.6
                    }}>
                        {msg.text}
                    </div>
                )}
                
                {msg.type === 'setup-submit' && (
                  <div style={{
                      background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)',
                      padding: '12px 16px', borderRadius: 16, borderTopRightRadius: 4,
                      color: '#4ade80', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8
                  }}>
                      <CheckCircle2 size={16} />
                      {msg.text}
                  </div>
                )}

                {msg.type === 'file-upload' && (
                  <div style={{
                      background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.2)',
                      padding: '12px 16px', borderRadius: 16, borderTopRightRadius: 4,
                      color: '#a5b4fc', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8
                  }}>
                      <ImageIcon size={16} />
                      {msg.text}
                  </div>
                )}
                
                {msg.type === 'analysis-complete' && (
                   <div style={{
                    background: 'rgba(20, 20, 40, 0.8)', border: '1px solid rgba(99, 102, 241, 0.3)',
                    padding: '16px', borderRadius: 16, borderTopLeftRadius: 4,
                    color: '#e2e8f0', fontSize: 14,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                       <Sparkles size={16} color="#06b6d4" />  
                       <span style={{ fontWeight: 'bold' }}>Analysis Complete</span>
                    </div>
                    {msg.text}
                </div>
                )}
            </div>
          </div>
        ))}

        {isSetupActive && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(20, 20, 40, 0.8)', border: '1px solid rgba(99, 102, 241, 0.3)',
              padding: '24px', borderRadius: 16, marginLeft: 44
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 'bold', color: '#f1f5f9', marginBottom: 16 }}>Style Guide Settings</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              {['primaryColor', 'secondaryColor', 'buttonColor', 'iconColor'].map(field => (
                <div key={field}>
                  <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
                    {field.replace('Color', ' Color').replace(/^./, c => c.toUpperCase())}
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <input 
                      type="color" 
                      value={setupForm[field]} 
                      onChange={e => setSetupForm(f => ({ ...f, [field]: e.target.value }))}
                      style={{ width: 28, height: 28, padding: 0, border: 'none', borderRadius: 4, cursor: 'pointer', background: 'transparent' }} 
                    />
                    <span style={{ fontSize: 12, color: '#e2e8f0', fontFamily: 'monospace' }}>{setupForm[field]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Font Family</label>
              <select 
                value={setupForm.fontFamily}
                onChange={e => setSetupForm(f => ({ ...f, fontFamily: e.target.value }))}
                style={{
                  width: '100%', padding: '10px 12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 8, color: '#e2e8f0', outline: 'none'
                }}
              >
                <option value="Outfit">Outfit</option>
                <option value="Inter">Inter</option>
                <option value="Roboto">Roboto</option>
                <option value="system-ui">System UI</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={setupForm.spellCheck}
                  onChange={e => setSetupForm(f => ({ ...f, spellCheck: e.target.checked }))}
                  style={{ accentColor: '#6366f1', width: 16, height: 16 }}
                />
                <span style={{ fontSize: 13, color: '#e2e8f0' }}>Enable Spell Checking</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={setupForm.alignmentCheck}
                  onChange={e => setSetupForm(f => ({ ...f, alignmentCheck: e.target.checked }))}
                  style={{ accentColor: '#6366f1', width: 16, height: 16 }}
                />
                <span style={{ fontSize: 13, color: '#e2e8f0' }}>Enable Alignment Checking (Low Priority)</span>
              </label>
            </div>

            <button 
              onClick={handleSetupSubmit}
              className="btn-premium"
              style={{
                width: '100%', padding: '12px', borderRadius: 10, border: 'none',
                color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: 14
              }}
            >
              Save Configuration
            </button>
          </motion.div>
        )}
        
        {isAnalyzing && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 44, color: '#94a3b8', fontSize: 14 }}>
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                   <Sparkles size={16} color="#6366f1" />
               </motion.div>
               Analyzing new file...
            </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(99,102,241,0.08)', background: 'rgba(6,6,20,0.5)' }}>
        {!isSetupActive && (
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <label style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              padding: '10px', background: 'rgba(99,102,241,0.1)', border: '1px dashed rgba(99,102,241,0.3)',
              borderRadius: 10, cursor: 'pointer', color: '#818cf8', fontSize: 13, transition: 'all 0.2s',
            }}>
                <Upload size={16} /> Upload Screenshot
                <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
            </label>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, opacity: isSetupActive ? 0.3 : 1, pointerEvents: isSetupActive ? 'none' : 'auto' }}>
          <div style={{ flex: 1, position: 'relative' }}>
             <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={isSetupActive ? "Complete setup first..." : "Type a message or paste Figma link..."}
              style={{
                width: '100%', padding: '14px 16px',
                background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(99,102,241,0.15)',
                borderRadius: 12, color: '#f1f5f9', fontSize: 14, outline: 'none'
              }}
            />
          </div>
          <button
            onClick={handleSendMessage}
            style={{
              padding: '0 16px', borderRadius: 12, border: 'none',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
