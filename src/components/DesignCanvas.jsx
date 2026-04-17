import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Image as ImageIcon,
  ZoomIn, ZoomOut, RotateCcw, Maximize2,
  Eye, EyeOff, Scan, Layers, Mouse,
} from 'lucide-react';

export default function DesignCanvas({ activeFile, sessionFiles, onSelectFile, onMarkerClick, activeFeedback, isAnalyzing }) {
  const uploadedImage = activeFile?.url;
  const feedbackMarkers = activeFile?.feedback || [];
  const [zoom, setZoom] = useState(1);
  const [showMarkers, setShowMarkers] = useState(true);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  // Mouse wheel zoom
  const handleWheel = useCallback((e) => {
    if (!uploadedImage || isAnalyzing) return;
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    setZoom((prev) => Math.max(0.2, Math.min(5, Math.round((prev + delta * prev) * 100) / 100)));
  }, [uploadedImage, isAnalyzing]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  // Pan
  const handleMouseDown = useCallback((e) => {
    // Enable panning for left-click (0), middle-click (1), or alt+left-click
    if (e.button === 0 || e.button === 1) {
      // If left click, we only pan if they aren't clicking a marker (handled by stopPropagation)
      e.preventDefault();
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  }, [pan]);

  const handleMouseMove = useCallback((e) => {
    if (!isPanning) return;
    setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
  }, [isPanning, panStart]);

  const handleMouseUp = useCallback(() => setIsPanning(false), []);

  useEffect(() => {
    if (isPanning) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => { window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('mouseup', handleMouseUp); };
    }
  }, [isPanning, handleMouseMove, handleMouseUp]);

  const resetView = () => { setZoom(1); setPan({ x: 0, y: 0 }); };


  const severityStyles = {
    critical: { bg: '#ef4444', ring: 'rgba(239,68,68,0.4)', glow: 'rgba(239,68,68,0.3)' },
    warning: { bg: '#f59e0b', ring: 'rgba(245,158,11,0.4)', glow: 'rgba(245,158,11,0.3)' },
    info: { bg: '#3b82f6', ring: 'rgba(59,130,246,0.4)', glow: 'rgba(59,130,246,0.3)' },
    success: { bg: '#22c55e', ring: 'rgba(34,197,94,0.4)', glow: 'rgba(34,197,94,0.3)' },
  };

  return (
    <div className="design-canvas-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: '#06060e', position: 'relative', height: '100%' }}>
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '25%', left: '33%', width: 500, height: 500, background: 'rgba(99,102,241,0.02)', borderRadius: '50%', filter: 'blur(120px)', animation: 'orb-float-1 20s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '25%', right: '25%', width: 400, height: 400, background: 'rgba(6,182,212,0.02)', borderRadius: '50%', filter: 'blur(100px)', animation: 'orb-float-2 25s ease-in-out infinite' }} />
      </div>

      {/* ===== TOOLBAR ===== */}
      <div style={{
        position: 'relative', zIndex: 10, height: 56, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 24px',
        borderBottom: '1px solid rgba(99,102,241,0.08)',
        background: 'rgba(12,12,24,0.4)', backdropFilter: 'blur(16px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 16px', borderRadius: 10,
            background: 'rgba(6,6,14,0.4)', border: '1px solid rgba(99,102,241,0.08)',
          }}>
            <Layers size={15} color="#818cf8" />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.02em' }}>Canvas</span>
          </div>

          {uploadedImage && (
            <>
              <div style={{ width: 1, height: 24, background: 'rgba(99,102,241,0.08)' }} />
              <div style={{
                display: 'flex', alignItems: 'center', gap: 4,
                background: 'rgba(6,6,14,0.4)', border: '1px solid rgba(99,102,241,0.08)',
                borderRadius: 10, padding: 4,
              }}>
                <button onClick={() => setZoom((z) => Math.max(0.2, z - 0.25))} style={{ padding: 8, borderRadius: 8, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>
                  <ZoomOut size={16} />
                </button>
                <span style={{ fontSize: 13, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#818cf8', width: 56, textAlign: 'center' }}>
                  {Math.round(zoom * 100)}%
                </span>
                <button onClick={() => setZoom((z) => Math.min(5, z + 0.25))} style={{ padding: 8, borderRadius: 8, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }}>
                  <ZoomIn size={16} />
                </button>
              </div>
              <button onClick={resetView} style={{ padding: 8, borderRadius: 10, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }} title="Reset">
                <RotateCcw size={16} />
              </button>
              <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} style={{ padding: 8, borderRadius: 10, border: 'none', background: 'transparent', color: '#64748b', cursor: 'pointer' }} title="Fit">
                <Maximize2 size={16} />
              </button>

              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 10,
                background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.1)',
                marginLeft: 4,
              }}>
                <Mouse size={13} color="#818cf8" />
                <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(129,140,248,0.7)' }}>Scroll to zoom</span>
              </div>
            </>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {uploadedImage && (
            <button
              onClick={() => setShowMarkers(!showMarkers)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 16px', borderRadius: 10, fontSize: 13, fontWeight: 700,
                border: showMarkers ? '1px solid rgba(99,102,241,0.25)' : '1px solid rgba(99,102,241,0.08)',
                background: showMarkers ? 'rgba(99,102,241,0.12)' : 'rgba(6,6,14,0.4)',
                color: showMarkers ? '#818cf8' : '#475569',
                cursor: 'pointer', transition: 'all 0.3s',
              }}
            >
              {showMarkers ? <Eye size={15} /> : <EyeOff size={15} />}
              {showMarkers ? 'Markers On' : 'Markers Off'}
            </button>
          )}
        </div>
      </div>

      {sessionFiles?.length > 1 && (
        <div style={{
          height: 48, background: 'rgba(12,12,24,0.6)', borderBottom: '1px solid rgba(99,102,241,0.08)',
          display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px', overflowX: 'auto'
        }}>
          {sessionFiles.map(f => (
            <button
              key={f.id}
              onClick={() => onSelectFile(f.id)}
              style={{
                padding: '6px 12px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                border: activeFile?.id === f.id ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.05)',
                background: activeFile?.id === f.id ? 'rgba(99,102,241,0.1)' : 'transparent',
                color: activeFile?.id === f.id ? '#f1f5f9' : '#94a3b8', fontSize: 13, fontWeight: 'bold'
              }}
            >
              <ImageIcon size={14} /> {f.name}
            </button>
          ))}
        </div>
      )}

      {/* ===== CANVAS ===== */}
      <div
        ref={canvasRef}
        className="dot-pattern"
        style={{
          flex: 1, overflow: 'hidden', position: 'relative', zIndex: 10,
          cursor: isPanning ? 'grabbing' : uploadedImage ? 'grab' : 'default',
        }}
        onMouseDown={uploadedImage ? handleMouseDown : undefined}
      >
        {!uploadedImage ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: 48, flexDirection: 'column' }}>
             <div style={{
                  width: 96, height: 96, borderRadius: 24, marginBottom: 24,
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1), rgba(6,182,212,0.15))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(99,102,241,0.1)',
                }}>
                  <ImageIcon size={40} color="#818cf8" />
             </div>
             <h3 style={{ fontSize: 20, color: '#f1f5f9', fontFamily: 'Outfit, sans-serif' }}>No active file</h3>
             <p style={{ color: '#94a3b8', marginTop: 8 }}>Please use the chat panel to complete setup and upload a screenshot or Figma link.</p>
          </div>
        ) : (
          /* ===== DESIGN WITH MARKERS ===== */
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100%', padding: 40 }}>
            <div
              style={{
                position: 'relative', display: 'inline-block',
                transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                transformOrigin: 'center center',
                transition: isPanning ? 'none' : 'transform 0.15s ease-out',
              }}
            >
              <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', border: '1px solid rgba(99,102,241,0.08)' }}>
                <img src={uploadedImage} alt="Uploaded design" draggable={false}
                  style={{ maxWidth: 'none', display: 'block', userSelect: 'none', maxHeight: '75vh', width: 'auto' }} />

                {isAnalyzing && (
                  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                    <motion.div
                      style={{
                        position: 'absolute', left: 0, width: '100%', height: 4,
                        background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.9), rgba(6,182,212,0.7), transparent)',
                        boxShadow: '0 0 40px 10px rgba(99,102,241,0.3)',
                      }}
                      initial={{ top: '-5%' }}
                      animate={{ top: '105%' }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                    />
                    <div style={{
                      position: 'absolute', inset: 0, background: 'rgba(99,102,241,0.04)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        style={{
                          width: 80, height: 80, borderRadius: 20,
                          background: 'rgba(6,6,14,0.7)', backdropFilter: 'blur(12px)',
                          border: '1px solid rgba(99,102,241,0.2)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <Scan size={36} color="#818cf8" />
                      </motion.div>
                    </div>
                  </div>
                )}
              </div>

              {/* Markers */}
              <AnimatePresence>
                {showMarkers && !isAnalyzing && feedbackMarkers.map((marker, index) => {
                  const isActive = activeFeedback === marker.id;
                  const style = severityStyles[marker.severity] || severityStyles.info;
                  return (
                    <motion.button
                      key={marker.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ delay: index * 0.12, type: 'spring', stiffness: 300, damping: 20 }}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => { e.stopPropagation(); onMarkerClick(marker.id); }}
                      style={{
                        position: 'absolute', cursor: 'pointer',
                        left: `${marker.marker.x}%`, top: `${marker.marker.y}%`,
                        transform: 'translate(-50%, -50%)',
                        zIndex: isActive ? 20 : 10,
                        background: 'none', border: 'none', padding: 0,
                      }}
                    >
                      {isActive && (
                        <motion.div
                          style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: style.glow }}
                          animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 13, fontWeight: 800, color: 'white',
                        backgroundColor: style.bg,
                        boxShadow: isActive
                          ? `0 0 0 4px ${style.ring}, 0 6px 24px ${style.glow}`
                          : `0 0 0 3px ${style.ring}, 0 3px 12px ${style.glow}`,
                        transform: isActive ? 'scale(1.3)' : 'scale(1)',
                        transition: 'transform 0.3s',
                        animation: isActive ? undefined : 'marker-pulse 2.5s ease-in-out infinite',
                      }}>
                        {index + 1}
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* Zoom HUD */}
      {uploadedImage && !isAnalyzing && (
        <div style={{
          position: 'absolute', bottom: 24, right: 24, zIndex: 20,
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 18px', borderRadius: 14,
          background: 'rgba(12,12,24,0.85)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(99,102,241,0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}>
          <Mouse size={15} color="#818cf8" />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>{Math.round(zoom * 100)}%</span>
          <div style={{ width: 1, height: 16, background: 'rgba(99,102,241,0.12)', margin: '0 4px' }} />
          <button onClick={resetView} style={{ fontSize: 12, fontWeight: 600, color: '#818cf8', background: 'none', border: 'none', cursor: 'pointer' }}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
