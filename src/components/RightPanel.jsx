import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, ClipboardCheck, Sparkles, CheckCircle2,
  AlertTriangle, AlertCircle, Info, ChevronRight, Lightbulb,
  Target, Type, Palette, Layout, Navigation, SpellCheck, Scan,
  ArrowRight, FileWarning, BookOpen, Gauge, Zap,
  Send, Upload, Image as ImageIcon, Eye, Settings
} from 'lucide-react';

// ===================== SEVERITY CONFIG =====================
const severityConfig = {
  critical: { icon: AlertTriangle, color: '#ef4444', label: 'Critical' },
  warning: { icon: AlertCircle, color: '#f59e0b', label: 'Warning' },
  info: { icon: Info, color: '#3b82f6', label: 'Info' },
  success: { icon: CheckCircle2, color: '#22c55e', label: 'Good' },
  bug: { icon: FileWarning, color: '#f43f5e', label: 'Mismatch' },
};

const sectionIcons = {
  'Navigation Bar': Navigation, 'Hero Section': Layout,
  'Feature Cards': Palette, Footer: Layout, Typography: Type,
};

// ===================== FEEDBACK CARD =====================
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
      className="review-card"
      style={{
        borderRadius: 14, cursor: 'pointer', transition: 'all 0.3s',
        border: isActive ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(99,102,241,0.06)',
        background: isActive ? 'rgba(99,102,241,0.06)' : 'rgba(6,6,14,0.2)',
      }}
      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(20,20,40,0.5)'; }}
      onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'rgba(6,6,14,0.2)'; }}
    >
      <div style={{ padding: '16px 18px' }}>
        {/* Header Row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: `${config.color}15`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SeverityIcon size={16} color={config.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span className={`badge-${item.severity}`} style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
                padding: '2px 8px', borderRadius: 20,
                background: `${config.color}15`, color: config.color,
              }}>
                {config.label}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#475569' }}>
                <SectionIcon size={10} /> {item.section}
              </span>
            </div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.4 }}>
              {item.title}
            </h4>
          </div>
          <div style={{
            width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
            background: `${config.color}20`, color: config.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800,
          }}>
            {index + 1}
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.7, marginTop: 10, paddingLeft: 48 }}>
          {item.description}
        </p>

        {/* Suggestion toggle */}
        <button
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 11, fontWeight: 700, color: '#818cf8',
            marginTop: 10, paddingLeft: 48, background: 'none', border: 'none', cursor: 'pointer',
          }}
        >
          <Lightbulb size={12} />
          {expanded ? 'Hide' : 'View'} Suggestion
          <motion.span animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
            <ChevronRight size={12} />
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
                marginTop: 10, marginLeft: 48, padding: 12, borderRadius: 10,
                background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.1)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Zap size={12} color="#06b6d4" style={{ flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.7 }}>{item.suggestion}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ===================== COMPARISON REPORT CARD =====================
function ComparisonReport({ data }) {
  // If data is just a string (mock result or old format), we try to parse it
  // But for better UX, we expect structured data. For now, let's keep it robust.
  const isStructured = Array.isArray(data?.findings);
  
  if (!isStructured) {
    return (
      <div style={{
        background: 'rgba(20,20,40,0.8)', border: '1px solid rgba(99,102,241,0.15)',
        padding: '16px', borderRadius: 18, color: '#e2e8f0', fontSize: 13,
        whiteSpace: 'pre-wrap', fontFamily: 'monospace', lineHeight: 1.6
      }}>
        {typeof data === 'string' ? data : JSON.stringify(data)}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Sparkles size={16} color="#818cf8" />
        </div>
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 800, color: '#f1f5f9' }}>Design Comparison Audit</h4>
          <p style={{ fontSize: 11, color: '#64748b' }}>AI-powered visual regression analysis</p>
        </div>
      </div>
      
      {data.findings.map((item, idx) => {
        const config = severityConfig[item.severity] || severityConfig.info;
        const SeverityIcon = config.icon;
        return (
          <motion.div
            key={idx}
            className="finding-card"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            style={{
              padding: '16px', borderRadius: 14, background: 'rgba(6,6,14,0.4)',
              border: `1px solid ${config.color}20`,
              boxShadow: `0 4px 12px ${config.color}05`,
              breakInside: 'avoid',
              marginBottom: 16
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ padding: '6px', borderRadius: 8, background: `${config.color}15` }}>
                <SeverityIcon size={14} color={config.color} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#f1f5f9' }}>{item.feature}</span>
              <span className={`badge-${item.severity}`} style={{
                marginLeft: 'auto', fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
                padding: '2px 8px', borderRadius: 20, background: `${config.color}15`, color: config.color
              }}>{item.severity}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              <div style={{ padding: '10px', borderRadius: 10, background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.1)' }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', marginBottom: 4 }}>Design Spec</p>
                <p style={{ fontSize: 12, color: '#e2e8f0' }}>{item.spec}</p>
              </div>
              <div style={{ padding: '10px', borderRadius: 10, background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.1)' }}>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#f43f5e', textTransform: 'uppercase', marginBottom: 4 }}>Implementation</p>
                <p style={{ fontSize: 12, color: '#e2e8f0' }}>{item.actual}</p>
              </div>
            </div>

            {item.deviation && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Scan size={12} color="#94a3b8" />
                <span style={{ fontSize: 11, color: '#94a3b8' }}><b>Mismatch:</b> {item.deviation}</span>
              </div>
            )}

            {item.fix && (
              <div style={{ marginBottom: 12, padding: '10px', borderRadius: 10, background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <Zap size={12} color="#22c55e" />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#22c55e', textTransform: 'uppercase' }}>Tailwind Fix</span>
                </div>
                <code style={{ display: 'block', fontSize: 11, color: '#4ade80', fontFamily: 'JetBrains Mono, monospace', background: 'rgba(0,0,0,0.3)', padding: '6px 8px', borderRadius: 6 }}>
                  {item.fix}
                </code>
              </div>
            )}
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px', borderRadius: 10, background: 'rgba(0,0,0,0.2)' }}>
              <Lightbulb size={12} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
              <p style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.6 }}>{item.recommendation}</p>
            </div>
          </motion.div>
        );
      })}
      
      <button onClick={() => window.print()} className="print-hide" style={{
        marginTop: 10, padding: '12px', borderRadius: 12, border: '1px solid rgba(99,102,241,0.2)',
        background: 'rgba(99,102,241,0.08)', color: '#818cf8', fontSize: 13, fontWeight: 700, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.3s'
      }}>
        <Navigation size={15} /> Export PDF Report
      </button>
    </div>
  );
}

// ===================== COMPARISON SETUP =====================
function ComparisonSetup({ onComplete }) {
  const [projectName, setProjectName] = useState('New Comparison Audit');
  const [images, setImages] = useState({ figma: null, fe: null });
  const [figmaLink, setFigmaLink] = useState('');
  const [webLink, setWebLink] = useState('');
  const [isComparing, setIsComparing] = useState(false);

  const handleUpload = (type, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setImages(prev => ({ ...prev, [type]: { file, preview: event.target.result } }));
    reader.readAsDataURL(file);
  };

  const handleCompare = async () => {
    if ((!images.figma && !figmaLink) || !images.fe) return;
    setIsComparing(true);
    
    const formData = new FormData();
    if (images.figma) formData.append('figma_file', images.figma.file);
    if (figmaLink) formData.append('figma_link', figmaLink);
    if (webLink) formData.append('web_link', webLink);
    if (images.fe) formData.append('fe_file', images.fe.file);

    try {
      const res = await fetch('http://localhost:8000/compare', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      onComplete(data.structured_analysis || data.analysis, images.figma?.preview || '/demo-design.png', images.fe?.preview || '/demo-design.png', projectName);
    } catch (err) {
      console.error(err);
      onComplete("**Error:** Backend not responding.");
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{
      background: 'rgba(20,20,40,0.8)', border: '1px solid rgba(99,102,241,0.3)',
      padding: '24px', borderRadius: 18, marginLeft: 20, marginRight: 20
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        {/* Project Name */}
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            PROJECT NAME
          </label>
          <input type="text" value={projectName} onChange={e => setProjectName(e.target.value)}
            placeholder="Enter project name..." 
            style={{ width: '100%', padding: '12px 14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12, color: '#f1f5f9', fontSize: 14, fontWeight: 700 }} />
        </div>

        {/* Figma Input Selection */}
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            1. Figma Design (Screenshot or Link)
          </label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <input type="text" value={figmaLink} onChange={e => setFigmaLink(e.target.value)}
              placeholder="Paste Figma Link..." 
              style={{ flex: 1, padding: '10px 12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 10, color: '#f1f5f9', fontSize: 13 }} />
          </div>
          <div style={{
            position: 'relative', height: 80, borderRadius: 12, border: '1px dashed rgba(99,102,241,0.2)',
            background: 'rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {images.figma ? (
              <img src={images.figma.preview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center' }}>
                <Upload size={16} color="#475569" style={{ marginBottom: 4 }} />
                <p style={{ fontSize: 10, color: '#475569' }}>Or upload screenshot</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={(e) => handleUpload('figma', e)}
              style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
          </div>
        </div>

        {/* FE Implementation */}
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            2. Website URL or Implementation Screenshot
          </label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <input type="text" value={webLink} onChange={e => setWebLink(e.target.value)}
              placeholder="Paste Live Website URL..." 
              style={{ flex: 1, padding: '10px 12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 10, color: '#f1f5f9', fontSize: 13 }} />
          </div>
          <div style={{
            position: 'relative', height: 120, borderRadius: 12, border: '1px dashed rgba(99,102,241,0.2)',
            background: 'rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {images.fe ? (
              <img src={images.fe.preview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center' }}>
                <Upload size={20} color="#475569" style={{ marginBottom: 8 }} />
                <p style={{ fontSize: 11, color: '#475569' }}>Click to upload implementation</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={(e) => handleUpload('fe', e)}
              style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
          </div>
        </div>
      </div>

        <button
        onClick={handleCompare}
        disabled={((!images.figma && !figmaLink) || (!images.fe && !webLink)) || isComparing}
        className="btn-premium"
        style={{
          width: '100%', padding: '14px', borderRadius: 12, border: 'none', color: 'white',
          fontWeight: 800, cursor: 'pointer', fontSize: 14, opacity: (((!images.figma && !figmaLink) || (!images.fe && !webLink)) || isComparing) ? 0.5 : 1
        }}
      >
        {isComparing ? 'AI is Analyzing...' : 'Run Visual Regression Audit'}
      </button>
    </motion.div>
  );
}

// ===================== GRAMMAR ITEM =====================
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
      style={{
        borderRadius: 14, border: '1px solid rgba(99,102,241,0.06)',
        background: 'rgba(6,6,14,0.2)', transition: 'all 0.3s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(20,20,40,0.5)'}
      onMouseLeave={e => e.currentTarget.style.background = 'rgba(6,6,14,0.2)'}
    >
      <button onClick={() => setExpanded(!expanded)} style={{ width: '100%', padding: '16px 18px', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: `${config.color}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <TypeIcon size={16} color={config.color} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{
                fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
                padding: '2px 8px', borderRadius: 20,
                background: `${config.color}18`, color: config.color,
              }}>
                {config.label}
              </span>
              <span style={{ fontSize: 11, color: '#475569' }}>{item.location}</span>
            </div>
            <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.6 }}>{item.issue}</p>
          </div>
          <motion.span animate={{ rotate: expanded ? 90 : 0 }} style={{ display: 'flex', marginTop: 4, color: '#475569' }}>
            <ChevronRight size={14} />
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
            <div style={{ padding: '0 18px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.1)' }}>
                <p style={{ fontSize: 12, color: '#475569', textDecoration: 'line-through', lineHeight: 1.6 }}>{item.original}</p>
              </div>
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.1)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <ArrowRight size={14} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: '#22c55e', fontWeight: 500, lineHeight: 1.6 }}>{item.suggestion}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ===================== MAIN COMPONENT =====================
export default function RightPanel({ session, activeFile, onUpdateSession, isAnalyzing, activeFeedback, onFeedbackSelect }) {
  const [activeTab, setActiveTab] = useState('chat');
  const [reviewSubTab, setReviewSubTab] = useState('design');
  const [inputValue, setInputValue] = useState('');
  const [setupForm, setSetupForm] = useState(
    session?.settings || {
      primaryColor: '#6366f1', secondaryColor: '#818cf8',
      buttonColor: '#4f46e5', iconColor: '#64748b',
      fontFamily: 'Outfit', spellCheck: true, alignmentCheck: false,
    }
  );

  const feedback = activeFile?.feedback || [];
  const grammarAudit = activeFile?.grammarAudit || [];
  const totalIssues = feedback.length + grammarAudit.length;

  const severityCounts = {
    critical: feedback.filter(f => f.severity === 'critical').length,
    warning: feedback.filter(f => f.severity === 'warning').length,
    info: feedback.filter(f => f.severity === 'info').length,
    success: feedback.filter(f => f.severity === 'success').length,
  };
  const sections = [...new Set(feedback.map(f => f.section))];
  const score = feedback.length > 0 ? Math.max(30, 100 - (severityCounts.critical * 12 + severityCounts.warning * 6 + severityCounts.info * 2)) : 0;

  const isSetupActive = session?.status === 'setup';
  const isCompareSetupActive = session?.status === 'compare-setup';

  // ---- Handlers ----
  const handleComparisonComplete = (analysis, figmaUrl, feUrl) => {
    const newFileId = `compare-file-${Date.now()}`;
    onUpdateSession({
      ...session,
      status: 'chat',
      files: [...(session.files || []), { id: newFileId, url: feUrl, name: 'Comparison Result', feedback: [], grammarAudit: [] }],
      chatMessages: [
        ...(session.chatMessages || []),
        { id: `msg-${Date.now()}`, sender: 'user', type: 'text', text: 'Compared Figma Design vs Implementation' },
        { id: `msg-${Date.now()+1}`, sender: 'ai', type: 'analysis-complete', text: analysis }
      ]
    }, newFileId);
  };
  const handleSetupSubmit = () => {
    onUpdateSession({
      ...session, settings: setupForm, status: 'chat',
      chatMessages: [
        ...(session.chatMessages || []),
        { id: `msg-${Date.now()}`, sender: 'user', type: 'setup-submit', text: 'Style guide configured.' },
        { id: `msg-${Date.now()+1}`, sender: 'ai', type: 'text', text: 'Great! Configuration saved. Upload a screenshot or paste a Figma link to start the review.' },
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
        files: [...(session.files || []), { id: newFileId, url: event.target.result, name: file.name, feedback: [], grammarAudit: [], isAnalyzing: true }],
        chatMessages: [...(session.chatMessages || []), { id: `msg-${Date.now()}`, sender: 'user', type: 'file-upload', text: `Uploaded ${file.name}`, fileId: newFileId }]
      }, newFileId);
    };
    reader.readAsDataURL(file);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    if (inputValue.includes('figma.com/')) {
      const newFileId = `file-${Date.now()}`;
      onUpdateSession({
        ...session,
        files: [...(session.files || []), { id: newFileId, url: '/demo-design.png', name: 'Figma Import', feedback: [], grammarAudit: [], isAnalyzing: true }],
        chatMessages: [...(session.chatMessages || []), { id: `msg-${Date.now()}`, sender: 'user', type: 'file-upload', text: 'Imported Figma Link', fileId: newFileId }]
      }, newFileId);
    } else {
      onUpdateSession({
        ...session,
        chatMessages: [...(session.chatMessages || []), { id: `msg-${Date.now()}`, sender: 'user', type: 'text', text: inputValue }]
      });
    }
    setInputValue('');
  };

  if (!session) return (
    <div style={{ width: 420, height: '100%', background: '#0a0a14', borderLeft: '1px solid rgba(99,102,241,0.08)', flexShrink: 0 }} />
  );

  const reviewTabs = [
    { id: 'design', label: 'Design', icon: Palette, count: feedback.length },
    { id: 'grammar', label: 'Copy', icon: Type, count: grammarAudit.length },
  ];

  return (
    <div className="right-panel-main" style={{
      width: 420, height: '100%', display: 'flex', flexDirection: 'column',
      borderLeft: '1px solid rgba(99,102,241,0.08)',
      background: 'linear-gradient(180deg, #0c0c18 0%, #0a0a14 100%)',
      flexShrink: 0, overflow: 'hidden',
    }}>
      {/* PDF Header - Only visible on print */}
      <div className="print-only" style={{
        marginBottom: 40, borderBottom: '2px solid rgba(99,102,241,0.2)', paddingBottom: 24, textAlign: 'left'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="text-gradient" style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>DesignLens</h1>
            <p style={{ fontSize: 16, color: '#94a3b8' }}>AI-Powered Design Consistency Audit</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 13, color: '#64748b' }}>Date: {new Date().toLocaleDateString()}</p>
            <p style={{ fontSize: 13, color: '#64748b' }}>Project: {activeFile?.name || 'Live Comparison'}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
          <div style={{ padding: '12px 20px', borderRadius: 12, background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
            <p style={{ fontSize: 11, color: '#818cf8', fontWeight: 800, textTransform: 'uppercase', marginBottom: 4 }}>Design Score</p>
            <p style={{ fontSize: 24, fontWeight: 900, color: '#f1f5f9' }}>{score}</p>
          </div>
          <div style={{ padding: '12px 20px', borderRadius: 12, background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            <p style={{ fontSize: 11, color: '#ef4444', fontWeight: 800, textTransform: 'uppercase', marginBottom: 4 }}>Total Findings</p>
            <p style={{ fontSize: 24, fontWeight: 900, color: '#f1f5f9' }}>{totalIssues}</p>
          </div>
        </div>
      </div>
      {/* ===== TOP TAB SWITCHER ===== */}
      <div style={{ padding: '16px 16px 0', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
        <div style={{
          display: 'flex', gap: 4, padding: 4, borderRadius: 12,
          background: 'rgba(6,6,14,0.6)', border: '1px solid rgba(99,102,241,0.06)',
        }}>
          {[
            { id: 'chat', label: 'Chat', icon: MessageSquare },
            { id: 'review', label: 'Review', icon: ClipboardCheck, badge: totalIssues },
          ].map(tab => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, padding: '11px 16px', borderRadius: 9, fontSize: 13, fontWeight: 700,
                  border: 'none', cursor: 'pointer', transition: 'all 0.25s',
                  color: isActive ? 'white' : '#475569',
                  background: isActive ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : 'transparent',
                  boxShadow: isActive ? '0 4px 16px rgba(99,102,241,0.25)' : 'none',
                }}
              >
                <TabIcon size={15} />
                {tab.label}
                {tab.badge > 0 && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '1px 7px', borderRadius: 20, minWidth: 18, textAlign: 'center',
                    background: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(99,102,241,0.15)',
                    color: isActive ? 'white' : '#818cf8',
                  }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== CHAT TAB ===== */}
      {activeTab === 'chat' && (
        <>
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {(session.chatMessages || []).map(msg => (
              <div key={msg.id} style={{ display: 'flex', gap: 10, flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                {msg.sender === 'ai' ? (
                  <div style={{
                    width: 30, height: 30, borderRadius: 10, flexShrink: 0,
                    background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Sparkles size={14} color="white" />
                  </div>
                ) : (
                  <div style={{
                    width: 30, height: 30, borderRadius: 10, flexShrink: 0,
                    background: 'rgba(99,102,241,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#818cf8', fontSize: 12, fontWeight: 'bold'
                  }}>U</div>
                )}
                <div style={{ flex: 1, maxWidth: msg.type === 'analysis-complete' ? '100%' : '82%' }}>
                  {msg.type === 'text' && (
                    <div style={{
                      background: msg.sender === 'user' ? 'rgba(99,102,241,0.15)' : 'rgba(20,20,40,0.8)',
                      border: '1px solid rgba(99,102,241,0.08)',
                      padding: '10px 14px', borderRadius: 14,
                      borderTopRightRadius: msg.sender === 'user' ? 4 : 14,
                      borderTopLeftRadius: msg.sender === 'ai' ? 4 : 14,
                      color: '#e2e8f0', fontSize: 13, lineHeight: 1.6,
                      whiteSpace: 'pre-wrap', fontFamily: msg.type === 'analysis-complete' ? 'monospace' : 'inherit'
                    }}>{msg.text}</div>
                  )}
                  {msg.type === 'setup-submit' && (
                    <div style={{
                      background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
                      padding: '10px 14px', borderRadius: 14, borderTopRightRadius: 4,
                      color: '#4ade80', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8
                    }}><CheckCircle2 size={14} />{msg.text}</div>
                  )}
                  {msg.type === 'file-upload' && (
                    <div style={{
                      background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)',
                      padding: '10px 14px', borderRadius: 14, borderTopRightRadius: 4,
                      color: '#a5b4fc', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8
                    }}><ImageIcon size={14} />{msg.text}</div>
                  )}
                   {msg.type === 'analysis-complete' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <ComparisonReport data={msg.text} />
                      <button onClick={() => setActiveTab('review')} style={{
                        width: '100%', padding: '14px', borderRadius: 14, border: 'none',
                        background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
                        border: '1px solid rgba(99,102,241,0.3)',
                        color: '#a5b4fc', fontWeight: 900, fontSize: 13, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                      }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))';
                          e.currentTarget.style.transform = 'translateY(-1px)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        <ClipboardCheck size={16} />
                        View Audit Details
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Setup form */}
            {isSetupActive && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{
                background: 'rgba(20,20,40,0.8)', border: '1px solid rgba(99,102,241,0.3)', padding: 24, borderRadius: 20, margin: 20
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 16 }}>
                  <Settings size={20} color="#818cf8" />
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9' }}>Audit Setup</h3>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 8, textTransform: 'uppercase' }}>Project Name</label>
                  <input type="text" 
                    value={session.name} 
                    onChange={(e) => onUpdateSession({ ...session, name: e.target.value })}
                    style={{
                      width: '100%', padding: '12px 14px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(99,102,241,0.1)',
                      borderRadius: 12, color: 'white', fontSize: 15, fontWeight: 700
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                  {['primaryColor', 'secondaryColor', 'buttonColor', 'iconColor'].map(field => (
                    <div key={field}>
                      <label style={{ display: 'block', fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>
                        {field.replace('Color', ' Color').replace(/^./, c => c.toUpperCase())}
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(0,0,0,0.3)', padding: '5px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)' }}>
                        <input type="color" value={setupForm[field]} onChange={e => setSetupForm(f => ({ ...f, [field]: e.target.value }))}
                          style={{ width: 24, height: 24, padding: 0, border: 'none', borderRadius: 4, cursor: 'pointer', background: 'transparent' }} />
                        <span style={{ fontSize: 11, color: '#e2e8f0', fontFamily: 'monospace' }}>{setupForm[field]}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>Font Family</label>
                  <select value={setupForm.fontFamily} onChange={e => setSetupForm(f => ({ ...f, fontFamily: e.target.value }))}
                    style={{ width: '100%', padding: '8px 10px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 6, color: '#e2e8f0', outline: 'none' }}>
                    <option value="Outfit">Outfit</option><option value="Inter">Inter</option><option value="Roboto">Roboto</option><option value="system-ui">System UI</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                    <input type="checkbox" checked={setupForm.spellCheck} onChange={e => setSetupForm(f => ({ ...f, spellCheck: e.target.checked }))}
                      style={{ accentColor: '#6366f1', width: 15, height: 15 }} />
                    <span style={{ fontSize: 12, color: '#e2e8f0' }}>Enable Spell Checking</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                    <input type="checkbox" checked={setupForm.alignmentCheck} onChange={e => setSetupForm(f => ({ ...f, alignmentCheck: e.target.checked }))}
                      style={{ accentColor: '#6366f1', width: 15, height: 15 }} />
                    <span style={{ fontSize: 12, color: '#e2e8f0' }}>Alignment Check (Low Priority)</span>
                  </label>
                </div>
                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 10 }}>
                  <button onClick={() => onUpdateSession({ ...session, status: 'chat' })} style={{
                    padding: '11px', borderRadius: 9, border: '1px solid rgba(99,102,241,0.2)',
                    background: 'transparent', color: '#818cf8', fontWeight: 'bold', cursor: 'pointer', fontSize: 13
                  }}>Skip for Now</button>
                  <button onClick={handleSetupSubmit} className="btn-premium"
                    style={{ padding: '11px', borderRadius: 9, border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: 13 }}>
                    Save Configuration
                  </button>
                </div>
              </motion.div>
            )}

            {isCompareSetupActive && (
              <ComparisonSetup onComplete={handleComparisonComplete} />
            )}

            {isAnalyzing && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 40, color: '#94a3b8', fontSize: 13 }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                  <Sparkles size={14} color="#6366f1" />
                </motion.div>
                Analyzing new file...
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(99,102,241,0.08)', background: 'rgba(6,6,20,0.5)' }}>
            {!isSetupActive && !isCompareSetupActive && (
              <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                <label style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  padding: '9px', background: 'rgba(99,102,241,0.08)', border: '1px dashed rgba(99,102,241,0.25)',
                  borderRadius: 9, cursor: 'pointer', color: '#818cf8', fontSize: 12, fontWeight: 600, transition: 'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.08)'}
                >
                  <Upload size={14} /> Upload Screenshot
                  <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
                </label>
              </div>
            )}
            <div style={{ display: 'flex', gap: 10, opacity: (isSetupActive || isCompareSetupActive) ? 0.3 : 1, pointerEvents: (isSetupActive || isCompareSetupActive) ? 'none' : 'auto' }}>
              <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                placeholder={(isSetupActive || isCompareSetupActive) ? 'Complete setup first...' : 'Message or Figma link...'}
                style={{
                  flex: 1, padding: '12px 14px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(99,102,241,0.12)',
                  borderRadius: 10, color: '#f1f5f9', fontSize: 13, outline: 'none',
                }} />
              <button onClick={handleSendMessage} style={{
                padding: '0 14px', borderRadius: 10, border: 'none',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><Send size={16} /></button>
            </div>
          </div>
        </>
      )}

      {/* ===== REVIEW TAB ===== */}
      {activeTab === 'review' && (
        <>
          {/* Score + Sub-tabs */}
          {feedback.length > 0 && (
            <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
              {/* Score Ring */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
                  <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 36 36">
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="2.5" />
                    <motion.path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke="url(#scoreGrad)" strokeWidth="2.5" strokeLinecap="round"
                      initial={{ strokeDasharray: '0 100' }} animate={{ strokeDasharray: `${score} 100` }}
                      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }} />
                    <defs><linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" /><stop offset="50%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient></defs>
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="text-gradient" style={{ fontSize: 20, fontWeight: 900 }}>{score}</span>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <Gauge size={14} color="#818cf8" />
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>Design Score</p>
                  </div>
                  <p style={{ fontSize: 11, color: '#64748b' }}>{feedback.length} findings · {sections.length} sections</p>
                  <button onClick={() => window.print()} className="print-hide" style={{
                    padding: '10px 14px', borderRadius: 9, border: '1px solid rgba(99,102,241,0.2)',
                    background: 'rgba(99,102,241,0.06)', color: '#818cf8', fontSize: 12, fontWeight: 700,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, marginTop: 10
                  }}>
                    <BookOpen size={14} /> Download PDF
                  </button>
                </div>
              </div>

              {/* Severity mini badges */}
              <div style={{ display: 'flex', gap: 8 }}>
                {Object.entries(severityCounts).map(([key, count]) => {
                  const c = severityConfig[key];
                  return count > 0 ? (
                    <div key={key} style={{
                      flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                      padding: '10px 6px', borderRadius: 10,
                      border: '1px solid rgba(99,102,241,0.06)', background: 'rgba(6,6,14,0.3)',
                    }}>
                      <span style={{ fontSize: 18, fontWeight: 900, color: c.color }}>{count}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 2 }}>{c.label}</span>
                    </div>
                  ) : null;
                })}
              </div>

              {/* Sub-tabs: Design / Copy */}
              <div style={{ display: 'flex', gap: 4, marginTop: 16, padding: 3, borderRadius: 8, background: 'rgba(6,6,14,0.4)' }}>
                {reviewTabs.map(tab => {
                  const TabIcon = tab.icon;
                  const isActive = reviewSubTab === tab.id;
                  return (
                    <button key={tab.id} onClick={() => setReviewSubTab(tab.id)} style={{
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      padding: '8px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                      border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                      color: isActive ? '#f1f5f9' : '#475569',
                      background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                    }}>
                      <TabIcon size={13} /> {tab.label}
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 20,
                        background: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(6,6,14,0.6)', }}>{tab.count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Issue Cards */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 80px' }}>
            {feedback.length === 0 && grammarAudit.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 32, textAlign: 'center' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 18, marginBottom: 16,
                  background: 'linear-gradient(135deg, rgba(20,20,40,0.5), rgba(24,24,58,0.5))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(99,102,241,0.06)',
                }}>
                  <Target size={28} color="rgba(71,85,105,0.4)" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', marginBottom: 8 }}>No Issues Yet</h3>
                <p style={{ fontSize: 13, color: '#64748b', maxWidth: 240, lineHeight: 1.6 }}>
                  Upload a design in the Chat tab to get AI-powered review results here.
                </p>
                <button onClick={() => setActiveTab('chat')} style={{
                  marginTop: 16, padding: '9px 20px', borderRadius: 9, border: 'none',
                  background: 'rgba(99,102,241,0.1)', color: '#818cf8', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                }}>Go to Chat</button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {reviewSubTab === 'design' ? (
                  <>
                    {sections.map(section => {
                      const sectionFeedback = feedback.filter(f => f.section === section);
                      const SectionIcon = sectionIcons[section] || Target;
                      return (
                        <div key={section} style={{ marginBottom: 4 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 6px' }}>
                            <div style={{ width: 22, height: 22, borderRadius: 6, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <SectionIcon size={11} color="#818cf8" />
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(148,163,184,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{section}</span>
                            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(99,102,241,0.08), transparent)' }} />
                            <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', background: 'rgba(6,6,14,0.4)', padding: '3px 8px', borderRadius: 20 }}>{sectionFeedback.length}</span>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 6px' }}>
                      <div style={{ width: 22, height: 22, borderRadius: 6, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <SpellCheck size={11} color="#818cf8" />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(148,163,184,0.7)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Copywriting Audit</span>
                      <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, rgba(99,102,241,0.08), transparent)' }} />
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#475569', background: 'rgba(6,6,14,0.4)', padding: '3px 8px', borderRadius: 20 }}>{grammarAudit.length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {grammarAudit.map((item, idx) => (
                        <GrammarItem key={item.id} item={item} index={idx} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
