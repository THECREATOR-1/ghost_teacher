import { useState } from 'react';
import { Menu, Search, Bell, Upload, Camera, FileText, Ghost, Mic, Settings } from 'lucide-react';
import ColorBends from '@/components/ColorBends';
import Sidebar from '@/components/Sidebar';
import ChatInterface from '@/components/ChatInterface';
import NoteUploader from '@/components/NoteUploader';
import CameraCapture from '@/components/CameraCapture';
import VoiceTutor from '@/components/VoiceTutor';
import GlassCard from '@/components/GlassCard';
import GlassButton from '@/components/GlassButton';
import GlassInput from '@/components/GlassInput';
import { useAuth } from '@/hooks/useAuth';
import { useNotes } from '@/hooks/useNotes';
import type { Note } from '@/types';

interface DashboardProps {
  onSignOut: () => void;
}

type LeftTab = 'notes' | 'camera' | 'upload';

export default function Dashboard({ onSignOut }: DashboardProps) {
  const { user } = useAuth();
  const {
    subjects,
    activeSubject,
    activeSubjectId,
    setActiveSubjectId,
    addSubject,
    addNote,
    analyzeNote,
    addMessage,
    deleteNote,
  } = useNotes();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [leftTab, setLeftTab] = useState<LeftTab>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVoiceTutor, setShowVoiceTutor] = useState(false);
  const [ghostMode, setGhostMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleSendMessage = (content: string) => {
    if (content.trim()) {
      addMessage({ role: 'user', content });
    } else {
      // AI response triggered after analysis delay
      const response = generateDemoResponse(activeSubject.seniorName, ghostMode);
      addMessage({
        role: 'ai',
        content: response.content,
        styleMatchScore: response.score,
      });
    }
  };

  const handleCameraCapture = (filename: string, thumbnail: string) => {
    addNote(filename, 'image', thumbnail);
    setLeftTab('notes');
  };

  const handleAddNote = (filename: string, type: 'pdf' | 'image', thumbnail: string) => {
    addNote(filename, type, thumbnail);
  };

  const filteredNotes = activeSubject.notes.filter((n: Note) =>
    n.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ColorBends
        colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
        rotation={90}
        speed={0.15}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={0.8}
        noise={0.1}
        parallax={0.3}
        intensity={1.2}
        bandWidth={6}
      />

      <div className="relative z-10 flex h-screen">
        <Sidebar
          subjects={subjects}
          activeSubjectId={activeSubjectId}
          onSelectSubject={setActiveSubjectId}
          onAddSubject={addSubject}
          onSignOut={onSignOut}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 flex flex-col overflow-hidden md:ml-[280px]">
          {/* Top Bar */}
          <div className="top-bar">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-white/70 hover:text-white"
            >
              <Menu size={22} />
            </button>
            <div className="flex-1 max-w-md">
              <GlassInput
                placeholder="Search notes, subjects..."
                value={searchQuery}
                onChange={setSearchQuery}
                icon={<Search size={16} />}
                className="!py-2"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowVoiceTutor(true)}
                className="top-bar-btn"
                title="Voice Clone Preview"
              >
                <Mic size={18} />
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="top-bar-btn"
                title="Settings"
              >
                <Settings size={18} />
              </button>
              <button className="top-bar-btn relative">
                <Bell size={18} />
                <span className="notification-dot" />
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ff5c7a] to-[#8a5cff] flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0).toUpperCase() || 'S'}
              </div>
            </div>
          </div>

          {showSettings && (
            <div className="px-6 py-3">
              <GlassCard className="p-4 flex items-center justify-between max-w-md">
                <div className="flex items-center gap-2">
                  <Ghost size={18} className="text-[#8a5cff]" />
                  <div>
                    <p className="text-white text-sm font-medium">Ghost Mode</p>
                    <p className="text-white/40 text-xs">Uses more of the senior's quirks</p>
                  </div>
                </div>
                <button
                  onClick={() => setGhostMode(!ghostMode)}
                  className={`toggle-switch ${ghostMode ? 'toggle-on' : ''}`}
                >
                  <span className="toggle-knob" />
                </button>
              </GlassCard>
            </div>
          )}

          {/* Subject Header */}
          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <span>{activeSubject.icon}</span>
                {activeSubject.name}
              </h1>
              <p className="text-white/50 text-sm mt-1">
                Senior: {activeSubject.seniorName} • {activeSubject.notes.length} notes •{' '}
                {activeSubject.chatHistory.length} messages
              </p>
            </div>
            <GlassButton
              onClick={() => setLeftTab('upload')}
              variant="gradient"
              className="hidden sm:flex"
            >
              <Upload size={16} />
              Upload Notes
            </GlassButton>
          </div>

          {/* Voice Profile */}
          {activeSubject.voiceProfile.explanationStyle !== 'Analyzing...' && (
            <div className="px-6 pb-3">
              <GlassCard className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">🧠</span>
                  <span className="text-white font-medium text-sm">
                    {activeSubject.seniorName}'s Voice Profile
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-white/40">Explanation Style</p>
                    <p className="text-white/80">{activeSubject.voiceProfile.explanationStyle}</p>
                  </div>
                  <div>
                    <p className="text-white/40">Shorthand</p>
                    <p className="text-white/80">{activeSubject.voiceProfile.shorthand}</p>
                  </div>
                  <div>
                    <p className="text-white/40">Tone</p>
                    <p className="text-white/80">{activeSubject.voiceProfile.tone}</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 flex flex-col lg:flex-row gap-4 px-6 pb-6 overflow-hidden">
            {/* Left Column - Notes/Camera/Upload */}
            <div className="flex-1 lg:flex-[3] min-h-0">
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setLeftTab('notes')}
                  className={`left-tab ${leftTab === 'notes' ? 'left-tab-active' : ''}`}
                >
                  <FileText size={16} />
                  <span>Uploaded Notes</span>
                </button>
                <button
                  onClick={() => setLeftTab('camera')}
                  className={`left-tab ${leftTab === 'camera' ? 'left-tab-active' : ''}`}
                >
                  <Camera size={16} />
                  <span>Camera</span>
                </button>
                <button
                  onClick={() => setLeftTab('upload')}
                  className={`left-tab ${leftTab === 'upload' ? 'left-tab-active' : ''}`}
                >
                  <Upload size={16} />
                  <span>Upload</span>
                </button>
              </div>

              <div className="h-[calc(100%-3rem)]">
                {leftTab === 'notes' && (
                  <NoteUploader
                    notes={filteredNotes}
                    onAddNote={handleAddNote}
                    onAnalyzeNote={analyzeNote}
                    onDeleteNote={deleteNote}
                    voiceProfile={activeSubject.voiceProfile}
                  />
                )}
                {leftTab === 'camera' && (
                  <CameraCapture onCapture={handleCameraCapture} />
                )}
                {leftTab === 'upload' && (
                  <NoteUploader
                    notes={[]}
                    onAddNote={handleAddNote}
                    onAnalyzeNote={analyzeNote}
                    onDeleteNote={deleteNote}
                    voiceProfile={activeSubject.voiceProfile}
                  />
                )}
              </div>
            </div>

            {/* Right Column - Chat */}
            <div className="flex-1 lg:flex-[2] min-h-0">
              <ChatInterface
                messages={activeSubject.chatHistory}
                onSendMessage={handleSendMessage}
                seniorName={activeSubject.seniorName}
                voiceProfile={activeSubject.voiceProfile}
                ghostMode={ghostMode}
              />
            </div>
          </div>
        </main>
      </div>

      {showVoiceTutor && (
        <VoiceTutor
          voiceProfile={activeSubject.voiceProfile}
          onClose={() => setShowVoiceTutor(false)}
        />
      )}
    </div>
  );
}

function generateDemoResponse(
  seniorName: string,
  ghostMode: boolean
): { content: string; score: number } {
  return {
    content: `Okay so like, think of recursion as a Russian doll 🪆 — each call opens a smaller version of itself until you hit the base case. → each doll = a function call → the tiniest doll = base case ∴ once you reach it, everything unwinds back up. eg. factorial(3) calls factorial(2) calls factorial(1) → boom, base case hit, now it all returns back up 💫${ghostMode ? ` (btw — ${seniorName}'s tip: always check your base case FIRST or you'll get stack overflow lol)` : ''}`,
    score: ghostMode ? 96 : 92,
  };
}
