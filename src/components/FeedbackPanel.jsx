import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, AlertCircle, Info, CheckCircle2,
  ChevronRight, Lightbulb, Target, Type, Palette,
  Layout, Navigation, SpellCheck, ArrowRight,
  Sparkles, FileWarning, BookOpen, Gauge, Zap,
} from 'lucide-react';

const severityConfig = {
  critical: { icon: AlertTriangle, color: '#ef4444', label: 'Critical' },
  warning: { icon: AlertCircle, color: '#f59e0b', label: 'Warning' },
  info: { icon: Info, color: '#3b82f6', label: 'Info' },
  success: { icon: CheckCircle2, color: '#22c55e', label: 'Good' },
};

const sectionIcons = {
  'Navigation Bar': Navigation, 'Hero Section': Layout,
  'Feature Cards': Palette, Footer: Layout, Typography: Type,
};

function FeedbackCard({ item, index, isActive, onClick }) {
  const [expanded, setExpanded] = useState(false);
  const config = severityConfig[item.severity] || severityConfig.info;
  const SeverityIcon = config.icon;
  const SectionIcon = sectionIcons[item.section] || Target;

  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onClick={onClick}
      style={{
        borderRadius: 16, cursor: 'pointer', transition: 'all 0.3s',
        border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid rgba(99,102,241,0.06)',
        background: isActive ? 'rgba(99,102,241,0.06)' : 'transparent',
      }}
    >
      <div style={{ padding: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: `${config.color}15`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SeverityIcon size={18} color={config.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em',
                padding: '3px 10px', borderRadius: 20,
                background: `${config.color}15`, color: config.color,
              }}>
                {config.label}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#475569' }}>
                <SectionIcon size={10} /> {item.section}
              </span>
            </div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.4 }}>
              {item.title}
            </h4>
          </div>
          <div style={{
            width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
            background: `${config.color}20`, color: config.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800,
          }}>
            {index + 1}
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7, marginTop: 14, paddingLeft: 54 }}>
          {item.description}
        </p>

        {/* Suggestion toggle */}
        <button
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 12, fontWeight: 700, color: '#818cf8',
            marginTop: 14, paddingLeft: 54, background: 'none', border: 'none', cursor: 'pointer',
          }}
        >
          <Lightbulb size={14} />
          View Suggestion
          <motion.span animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
            <ChevronRight size={14} />
          </motion.span>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                marginTop: 14, marginLeft: 54, padding: 16, borderRadius: 14,
                background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.1)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <Zap size={14} color="#06b6d4" style={{ flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.7 }}>{item.suggestion}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function GrammarItem({ item, index }) {
  const [expanded, setExpanded] = useState(false);
  const typeConfig = {
    grammar: { icon: BookOpen, color: '#ef4444', label: 'Grammar' },
    spelling: { icon: SpellCheck, color: '#f59e0b', label: 'Spelling' },
    tone: { icon: FileWarning, color: '#3b82f6', label: 'Tone' },
  };
  const config = typeConfig[item.type] || typeConfig.grammar;
  const TypeIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      style={{ borderRadius: 16, border: '1px solid rgba(99,102,241,0.06)', transition: 'all 0.3s' }}
    >
      <button onClick={() => setExpanded(!expanded)} style={{ width: '100%', padding: 20, textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: `${config.color}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <TypeIcon size={18} color={config.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em',
                padding: '3px 10px', borderRadius: 20,
                background: `${config.color}18`, color: config.color,
              }}>
                {config.label}
              </span>
              <span style={{ fontSize: 11, color: '#475569' }}>{item.location}</span>
            </div>
            <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>{item.issue}</p>
          </div>
          <motion.span animate={{ rotate: expanded ? 90 : 0 }} style={{ display: 'flex', marginTop: 4, color: '#475569' }}>
            <ChevronRight size={16} />
          </motion.span>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ padding: 16, borderRadius: 14, background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.1)' }}>
                <p style={{ fontSize: 13, color: '#475569', textDecoration: 'line-through', lineHeight: 1.6 }}>{item.original}</p>
              </div>
              <div style={{ padding: 16, borderRadius: 14, background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.1)', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <ArrowRight size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 13, color: '#22c55e', fontWeight: 500, lineHeight: 1.6 }}>{item.suggestion}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FeedbackPanel({ feedback, grammarAudit, activeFeedback, onFeedbackSelect, isAnalyzing }) {
  const [activeTab, setActiveTab] = useState('design');

  const tabs = [
    { id: 'design', label: 'Design Review', icon: Palette, count: feedback.length },
    { id: 'grammar', label: 'Copy Audit', icon: Type, count: grammarAudit.length },
  ];

  const severityCounts = {
    critical: feedback.filter((f) => f.severity === 'critical').length,
    warning: feedback.filter((f) => f.severity === 'warning').length,
    info: feedback.filter((f) => f.severity === 'info').length,
    success: feedback.filter((f) => f.severity === 'success').length,
  };

  const sections = [...new Set(feedback.map((f) => f.section))];
  const score = 72;

  return (
    <div style={{
      width: 420, height: '100%', display: 'flex', flexDirection: 'column',
      borderLeft: '1px solid rgba(99,102,241,0.08)',
      background: 'linear-gradient(180deg, #0c0c18 0%, #0a0a14 100%)',
      flexShrink: 0, position: 'relative', overflow: 'hidden',
    }}>
      {/* ===== HEADER ===== */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 20px rgba(99,102,241,0.25)',
            }}>
              <Sparkles size={22} color="white" />
            </div>
            {!isAnalyzing && feedback.length > 0 && (
              <div style={{
                position: 'absolute', top: -4, right: -4, width: 18, height: 18,
                borderRadius: '50%', background: '#22c55e',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid #0c0c18',
              }}>
                <CheckCircle2 size={10} color="white" />
              </div>
            )}
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>AI Analysis</h2>
            <p style={{ fontSize: 11, color: '#64748b', fontWeight: 600, letterSpacing: '0.05em', marginTop: 2 }}>Powered by DesignLens AI</p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: 6, padding: 6, borderRadius: 14,
          background: 'rgba(6,6,14,0.6)', border: '1px solid rgba(99,102,241,0.06)',
        }}>
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={isTabActive ? 'btn-premium' : ''}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, padding: '12px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700,
                  border: 'none', cursor: 'pointer',
                  color: isTabActive ? 'white' : '#475569',
                  background: isTabActive ? undefined : 'transparent',
                }}
              >
                <TabIcon size={15} />
                {tab.label}
                {tab.count > 0 && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20,
                    background: isTabActive ? 'rgba(255,255,255,0.2)' : 'rgba(6,6,14,0.6)',
                  }}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== SCORE ===== */}
      {activeTab === 'design' && feedback.length > 0 && (
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ position: 'relative', width: 72, height: 72, flexShrink: 0 }}>
              <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="2.5" />
                <motion.path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="url(#scoreG)" strokeWidth="2.5" strokeLinecap="round"
                  initial={{ strokeDasharray: '0 100' }}
                  animate={{ strokeDasharray: `${score} 100` }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                />
                <defs>
                  <linearGradient id="scoreG" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-gradient" style={{ fontSize: 22, fontWeight: 900 }}>{score}</span>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <Gauge size={16} color="#818cf8" />
                <p style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Design Score</p>
              </div>
              <p style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>Based on {feedback.length} findings across {sections.length} sections</p>
              <div style={{ width: '100%', height: 6, borderRadius: 99, background: 'rgba(6,6,14,0.6)', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 1.2, delay: 0.3 }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 20 }}>
            {Object.entries(severityCounts).map(([key, count]) => {
              const config = severityConfig[key];
              return (
                <div key={key} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  padding: '14px 8px', borderRadius: 14,
                  border: '1px solid rgba(99,102,241,0.06)', background: 'rgba(6,6,14,0.3)',
                }}>
                  <span style={{ fontSize: 22, fontWeight: 900, color: config.color }}>{count}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{config.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===== CONTENT ===== */}
      <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
        {isAnalyzing ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 40 }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} style={{ marginBottom: 32 }}>
              <div style={{
                width: 80, height: 80, borderRadius: 22,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 12px 40px rgba(99,102,241,0.25)',
              }}>
                <Sparkles size={32} color="white" />
              </div>
            </motion.div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: '#f1f5f9', marginBottom: 12, fontFamily: 'Outfit, sans-serif' }}>Analyzing Design</h3>
            <p style={{ fontSize: 14, color: '#64748b', textAlign: 'center', maxWidth: 280, lineHeight: 1.7, marginBottom: 32 }}>
              Running visual analysis, accessibility audit, and copy review...
            </p>
            <div style={{ width: '100%', maxWidth: 260, display: 'flex', flexDirection: 'column', gap: 16 }}>
              {['Visual Analysis', 'Accessibility Check', 'Copy Audit'].map((step, i) => (
                <motion.div key={step} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.4 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, delay: i * 0.4, repeat: Infinity }}
                    style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1' }} />
                  <span style={{ fontSize: 14, color: '#94a3b8', fontWeight: 500 }}>{step}</span>
                  <div style={{ flex: 1, height: 1, background: 'rgba(99,102,241,0.08)' }} />
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.8 + 0.5 }}>
                    <CheckCircle2 size={15} color="#22c55e" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
            <div style={{ width: '100%', maxWidth: 260, marginTop: 28 }}>
              <div style={{ width: '100%', height: 4, borderRadius: 99, background: 'rgba(20,20,40,0.6)', overflow: 'hidden' }}>
                <motion.div style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg, #6366f1, #06b6d4)' }}
                  initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 3.5, ease: 'easeInOut' }} />
              </div>
            </div>
          </div>
        ) : feedback.length === 0 && grammarAudit.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 48 }}>
            <div style={{ position: 'relative', marginBottom: 28 }}>
              <div style={{
                width: 80, height: 80, borderRadius: 22,
                background: 'linear-gradient(135deg, rgba(20,20,40,0.5), rgba(24,24,58,0.5))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(99,102,241,0.06)',
              }}>
                <Target size={36} color="rgba(71,85,105,0.4)" />
              </div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: 'absolute', top: -8, right: -8, width: 28, height: 28, borderRadius: '50%',
                  background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                <Sparkles size={12} color="#818cf8" />
              </motion.div>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', marginBottom: 12, fontFamily: 'Outfit, sans-serif' }}>No Analysis Yet</h3>
            <p style={{ fontSize: 14, color: '#64748b', textAlign: 'center', maxWidth: 280, lineHeight: 1.7 }}>
              Upload a design to get AI-powered visual review, accessibility audit, and copywriting analysis.
            </p>
          </div>
        ) : (
          <div style={{ padding: '20px 20px 80px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {activeTab === 'design' ? (
              <>
                {sections.map((section) => {
                  const sectionFeedback = feedback.filter((f) => f.section === section);
                  const SectionIcon = sectionIcons[section] || Target;
                  return (
                    <div key={section} style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 8px' }}>
                        <div style={{
                          width: 26, height: 26, borderRadius: 8,
                          background: 'rgba(99,102,241,0.1)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <SectionIcon size={13} color="#818cf8" />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(148,163,184,0.7)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                          {section}
                        </span>
                        <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(99,102,241,0.08), transparent)' }} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', background: 'rgba(6,6,14,0.4)', padding: '4px 10px', borderRadius: 20 }}>
                          {sectionFeedback.length}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {sectionFeedback.map((item, idx) => (
                          <FeedbackCard key={item.id} item={item} index={idx} isActive={activeFeedback === item.id} onClick={() => onFeedbackSelect(item.id)} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 8px' }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 8, background: 'rgba(99,102,241,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <SpellCheck size={13} color="#818cf8" />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(148,163,184,0.7)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                    Copywriting Audit
                  </span>
                  <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(99,102,241,0.08), transparent)' }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', background: 'rgba(6,6,14,0.4)', padding: '4px 10px', borderRadius: 20 }}>
                    {grammarAudit.length}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {grammarAudit.map((item, idx) => (
                    <GrammarItem key={item.id} item={item} index={idx} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
