import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import DesignCanvas from './components/DesignCanvas';
import RightPanel from './components/RightPanel';
import { mockSessions, generateMockFeedback, generateGrammarAudit } from './data/mockData';

function App() {
  const [sessions, setSessions] = useState(mockSessions);
  const [activeSessionId, setActiveSessionId] = useState(mockSessions[0]?.id || null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeFileId, setActiveFileId] = useState(mockSessions[0]?.files?.[0]?.id || null);
  const [activeFeedback, setActiveFeedback] = useState(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null;
  const activeFile = activeSession?.files?.find((f) => f.id === activeFileId) || null;
  const isAnalyzing = activeFile?.isAnalyzing || false;

  const handleSelectSession = useCallback((session) => {
    setActiveSessionId(session.id);
    setActiveFeedback(null);
    if (session.files?.length > 0) {
      setActiveFileId(session.files[0].id);
    } else {
      setActiveFileId(null);
    }
  }, []);

  const handleNewSession = useCallback(() => {
    const newSession = {
      id: `new-${Date.now()}`,
      name: 'Untitled Project',
      date: new Date().toISOString().split('T')[0],
      status: 'setup',
      feedbackCount: 0,
      settings: {
        primaryColor: '#6366f1',
        secondaryColor: '#818cf8',
        buttonColor: '#4f46e5',
        iconColor: '#64748b',
        fontFamily: 'Outfit',
        spellCheck: true,
        alignmentCheck: false,
      },
      files: [],
      chatMessages: [
         { id: 'setup-1', sender: 'ai', type: 'text', text: 'Welcome! Please configure your style guide before we begin.' }
      ]
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setActiveFileId(null);
    setActiveFeedback(null);
  }, []);

  const handleNewComparison = useCallback(() => {
    const newSession = {
      id: `compare-${Date.now()}`,
      name: 'Figma vs FE Comparison',
      date: new Date().toISOString().split('T')[0],
      status: 'compare-setup',
      feedbackCount: 0,
      settings: {
        primaryColor: '#6366f1',
        secondaryColor: '#818cf8',
        buttonColor: '#4f46e5',
        iconColor: '#64748b',
        fontFamily: 'Outfit',
        spellCheck: true,
        alignmentCheck: true,
      },
      files: [],
      chatMessages: [
         { id: 'setup-1', sender: 'ai', type: 'text', text: 'Welcome to Figma vs FE Comparison! Please upload your Figma design and the current FE implementation to start the analysis.' }
      ]
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setActiveFileId(null);
    setActiveFeedback(null);
  }, []);

  const handleUpdateSession = useCallback((updatedSession, newlyAddedFileId = null) => {
    setSessions((prev) => prev.map((s) => (s.id === updatedSession.id ? updatedSession : s)));
    if (newlyAddedFileId) {
       setActiveFileId(newlyAddedFileId);
       
       // Process mock analysis
       setTimeout(() => {
         setSessions(prev => prev.map(s => {
           if (s.id !== updatedSession.id) return s;
           
           const fileIndex = s.files.findIndex(f => f.id === newlyAddedFileId);
           if (fileIndex === -1) return s;
           
           const newFiles = [...s.files];
           newFiles[fileIndex] = {
             ...newFiles[fileIndex],
             isAnalyzing: false,
             feedback: generateMockFeedback(),
             grammarAudit: generateGrammarAudit()
           };

           const totalFeedback = newFiles.reduce((acc, f) => acc + (f.feedback?.length || 0), 0);

           return {
             ...s,
             files: newFiles,
             status: 'completed',
             feedbackCount: totalFeedback,
             chatMessages: [
               ...s.chatMessages,
               { id: `msg-${Date.now()}`, sender: 'ai', type: 'analysis-complete', text: `Found ${newFiles[fileIndex].feedback.length} design issues and ${newFiles[fileIndex].grammarAudit.length} copywriting suggestions.` }
             ]
           };
         }));
       }, 3500);
    }
  }, []);

  const handleMarkerClick = useCallback((feedbackId) => {
    setActiveFeedback((prev) => (prev === feedbackId ? null : feedbackId));
  }, []);

  return (
    <div style={{ display: 'flex', height: '100%', width: '100%', overflow: 'hidden', background: '#06060e', fontFamily: activeSession?.settings?.fontFamily || 'Outfit' }}>
      <Sidebar
        sessions={sessions}
        activeSession={activeSession}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onNewComparison={handleNewComparison}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <DesignCanvas
        activeFile={activeFile}
        sessionFiles={activeSession?.files || []}
        onSelectFile={(id) => setActiveFileId(id)}
        activeFeedback={activeFeedback}
        onMarkerClick={handleMarkerClick}
        isAnalyzing={isAnalyzing}
      />

      <RightPanel
        session={activeSession}
        activeFile={activeFile}
        onUpdateSession={handleUpdateSession}
        isAnalyzing={isAnalyzing}
        activeFeedback={activeFeedback}
        onFeedbackSelect={(id) => setActiveFeedback(prev => prev === id ? null : id)}
      />
    </div>
  );
}

export default App;
