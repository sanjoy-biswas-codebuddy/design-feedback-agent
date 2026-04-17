import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, Clock, CheckCircle2, Loader2,
  ChevronLeft, ChevronRight, Sparkles, Zap, Star,
  Settings, Bell, LayoutGrid, History,
} from 'lucide-react';

const statusConfig = {
  completed: { dot: 'bg-severity-success', label: 'Done', color: 'text-severity-success' },
  'in-review': { dot: 'bg-accent-secondary', label: 'Active', color: 'text-accent-secondary' },
  setup: { dot: 'bg-accent-secondary', label: 'Setup', color: 'text-accent-secondary' },
  chat: { dot: 'bg-accent-secondary', label: 'Active', color: 'text-accent-secondary' },
  'compare-setup': { dot: 'bg-severity-warning', label: 'Compare', color: 'text-severity-warning' },
};

const gradients = [
  'from-[#6366f1]/20 to-[#06b6d4]/20',
  'from-[#ef4444]/15 to-[#6366f1]/15',
  'from-[#06b6d4]/20 to-[#10b981]/15',
  'from-[#ec4899]/15 to-[#8b5cf6]/15',
  'from-[#f59e0b]/15 to-[#ec4899]/15',
];
const icons = [Zap, Star, LayoutGrid, Sparkles, Settings];

export default function Sidebar({ sessions, activeSession, onSelectSession, onNewSession, onNewComparison, collapsed, onToggleCollapse }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  const filteredSessions = sessions.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.aside
      className="sidebar-main"
      initial={false}
      animate={{ width: collapsed ? 72 : 310 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(99,102,241,0.08)',
        background: 'linear-gradient(180deg, #0c0c18 0%, #0a0a14 100%)',
        flexShrink: 0,
        overflow: 'hidden',
        position: 'relative',
        zIndex: 20,
      }}
    >
      {/* ===== LOGO HEADER ===== */}
      <div style={{ padding: collapsed ? '24px 12px 20px' : '28px 24px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {!collapsed ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 20px rgba(99,102,241,0.3)',
            }}>
              <Sparkles size={22} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', lineHeight: 1.2 }}>DesignLens</h1>
              <p style={{ fontSize: 11, color: '#64748b', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>AI Review Studio</p>
            </div>
          </div>
        ) : (
          <div style={{
            width: 44, height: 44, borderRadius: 14, margin: '0 auto',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(99,102,241,0.3)',
          }}>
            <Sparkles size={22} color="white" />
          </div>
        )}
        {!collapsed && (
          <button onClick={onToggleCollapse} style={{ padding: 8, borderRadius: 10, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {/* ===== NEW REVIEW BUTTON ===== */}
      <div style={{ padding: collapsed ? '0 10px 16px' : '0 20px 20px' }}>
        <button
          onClick={onNewSession}
          className="btn-premium"
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 10, padding: collapsed ? '14px 0' : '14px 20px',
            borderRadius: 14, border: 'none', color: 'white',
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}
        >
          <Plus size={18} strokeWidth={2.5} />
          {!collapsed && <span>New Review</span>}
        </button>
        <button
          onClick={onNewComparison}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 10, padding: collapsed ? '14px 0' : '12px 20px', marginTop: 10,
            borderRadius: 14, border: '1px solid rgba(99,102,241,0.25)', 
            background: 'rgba(99,102,241,0.1)', color: '#818cf8',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
          }}
        >
          <Sparkles size={16} color="#818cf8" />
          {!collapsed && <span>Compare Figma</span>}
        </button>
      </div>

      {/* ===== SEARCH ===== */}
      {!collapsed && (
        <div style={{ padding: '0 20px 16px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reviews..."
              style={{
                width: '100%', padding: '12px 16px 12px 42px',
                background: 'rgba(6,6,14,0.6)', border: '1px solid rgba(99,102,241,0.08)',
                borderRadius: 14, color: '#f1f5f9', fontSize: 13,
                outline: 'none', fontFamily: 'inherit',
              }}
            />
          </div>
        </div>
      )}

      {collapsed && (
        <div style={{ padding: '0 10px 12px', display: 'flex', justifyContent: 'center' }}>
          <button onClick={onToggleCollapse} style={{ padding: 12, borderRadius: 12, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* ===== HISTORY BUTTON ===== */}
      {!collapsed && (
        <div style={{ padding: '0 20px 16px' }}>
          <button
            onClick={() => setShowHistory(!showHistory)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '13px 16px', borderRadius: 14, fontSize: 14, fontWeight: 600,
              cursor: 'pointer', border: showHistory ? '1px solid rgba(99,102,241,0.2)' : '1px solid rgba(99,102,241,0.08)',
              background: showHistory ? 'rgba(99,102,241,0.08)' : 'rgba(6,6,14,0.4)',
              color: showHistory ? '#818cf8' : '#94a3b8',
              transition: 'all 0.3s',
            }}
          >
            <History size={18} />
            <span>Review History</span>
            <span style={{
              marginLeft: 'auto', fontSize: 12, fontWeight: 700,
              background: 'rgba(6,6,14,0.6)', padding: '4px 10px',
              borderRadius: 20, color: '#64748b',
            }}>
              {sessions.filter((s) => s.status === 'completed').length}
            </span>
          </button>
        </div>
      )}

      {/* ===== SECTION LABEL ===== */}
      {!collapsed && (
        <div style={{ padding: '4px 24px 8px' }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(71,85,105,0.5)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
            {showHistory ? 'All Reviews' : 'Recent'}
          </p>
        </div>
      )}

      {/* ===== SESSIONS LIST ===== */}
      <div style={{ flex: 1, overflowY: 'auto', padding: collapsed ? '0 8px 16px' : '0 16px 16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filteredSessions.map((session, index) => {
            const isActive = activeSession?.id === session.id;
            const status = statusConfig[session.status];
            const SessionIcon = icons[index % icons.length];

            return (
              <button
                key={session.id}
                onClick={() => onSelectSession(session)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  gap: collapsed ? 0 : 14, padding: collapsed ? 12 : 16,
                  borderRadius: 14, border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
                  background: isActive ? 'rgba(99,102,241,0.08)' : 'transparent',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.2s', justifyContent: collapsed ? 'center' : 'flex-start',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(26,26,56,0.5)'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                <div
                  className={`bg-gradient-to-br ${gradients[index % gradients.length]}`}
                  style={{
                    width: 44, height: 44, borderRadius: 14, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <SessionIcon size={18} color={isActive ? '#818cf8' : '#64748b'} />
                </div>

                {!collapsed && (
                  <>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{
                        fontSize: 14, fontWeight: 600, color: isActive ? '#f1f5f9' : '#94a3b8',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        lineHeight: 1.3,
                      }}>
                        {session.name}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                        <Clock size={12} color="#475569" />
                        <span style={{ fontSize: 12, color: '#475569' }}>{session.date}</span>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: status.dot === 'bg-severity-success' ? '#22c55e' : '#818cf8' }} />
                        <span style={{ fontSize: 12, fontWeight: 600, color: status.color === 'text-severity-success' ? '#22c55e' : '#818cf8' }}>{status.label}</span>
                      </div>
                    </div>

                    <span style={{
                      fontSize: 12, fontWeight: 700, color: '#475569',
                      background: 'rgba(6,6,14,0.5)', padding: '4px 10px',
                      borderRadius: 20,
                    }}>
                      {session.feedbackCount}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* History panel expanded */}
        {showHistory && !collapsed && (
          <div style={{
            marginTop: 16, padding: 20, borderRadius: 16,
            background: 'rgba(6,6,14,0.4)', border: '1px solid rgba(99,102,241,0.08)',
          }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', marginBottom: 14 }}>Completed Reviews</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sessions.filter((s) => s.status === 'completed').map((session) => (
                <button
                  key={session.id}
                  onClick={() => { onSelectSession(session); setShowHistory(false); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                    padding: 12, borderRadius: 12, border: 'none', cursor: 'pointer',
                    background: 'transparent', textAlign: 'left',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(26,26,56,0.4)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <CheckCircle2 size={16} color="#22c55e" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>{session.name}</p>
                    <p style={{ fontSize: 11, color: '#475569', marginTop: 3 }}>{session.date} · {session.feedbackCount} findings</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ===== FOOTER ===== */}
      {!collapsed && (
        <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(99,102,241,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.25))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: '#818cf8',
            }}>DR</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>Design Reviewer</p>
              <p style={{ fontSize: 12, color: '#818cf8', fontWeight: 500 }}>Pro Plan ✦</p>
            </div>
            <button style={{ padding: 8, borderRadius: 10, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>
              <Bell size={18} />
            </button>
          </div>
        </div>
      )}
    </motion.aside>
  );
}
