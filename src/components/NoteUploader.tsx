import { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, Sparkles, Trash2 } from 'lucide-react';
import GlassCard from './GlassCard';
import AnimatedGhost from './AnimatedGhost';
import type { Note, VoiceProfile } from '@/types';

interface NoteUploaderProps {
  notes: Note[];
  onAddNote: (filename: string, type: 'pdf' | 'image', thumbnail: string) => void;
  onAnalyzeNote: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  voiceProfile: VoiceProfile;
}

type TabType = 'notes' | 'upload';

export default function NoteUploader({
  notes,
  onAddNote,
  onAnalyzeNote,
  onDeleteNote,
  voiceProfile,
}: NoteUploaderProps) {
  const [activeTab, setActiveTab] = useState<TabType>('notes');
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const isPdf = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) return;

    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          onAddNote(
            file.name,
            isPdf ? 'pdf' : 'image',
            isPdf ? '📄' : '🖼️'
          );
          return 0;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleAnalyze = (noteId: string) => {
    setAnalyzingId(noteId);
    setTimeout(() => {
      onAnalyzeNote(noteId);
      setAnalyzingId(null);
    }, 3000);
  };

  return (
    <GlassCard className="notes-container flex flex-col h-full">
      <div className="flex items-center gap-1 p-3 border-b border-white/10">
        <button
          onClick={() => setActiveTab('notes')}
          className={`notes-tab ${activeTab === 'notes' ? 'notes-tab-active' : ''}`}
        >
          <FileText size={16} />
          <span>Uploaded Notes</span>
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`notes-tab ${activeTab === 'upload' ? 'notes-tab-active' : ''}`}
        >
          <Upload size={16} />
          <span>Upload</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'notes' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notes.length === 0 && (
              <div className="col-span-full text-center py-12 text-white/40">
                <FileText size={40} className="mx-auto mb-3 opacity-50" />
                <p className="text-sm">No notes uploaded yet. Switch to Upload to add some!</p>
              </div>
            )}
            {notes.map((note) => (
              <div key={note.id} className="note-card group">
                <div className="note-thumbnail">
                  <span className="text-3xl">{note.thumbnail}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{note.filename}</p>
                  <p className="text-white/40 text-xs">{note.dateUploaded}</p>
                  {note.analyzed && (
                    <div className="flex items-center gap-1 mt-1">
                      <Sparkles size={12} className="text-[#00ffd1]" />
                      <span className="text-[#00ffd1] text-xs">Analyzed</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  {!note.analyzed ? (
                    <button
                      onClick={() => handleAnalyze(note.id)}
                      disabled={analyzingId === note.id}
                      className="analyze-btn"
                    >
                      {analyzingId === note.id ? (
                        <span className="text-xs">Analyzing...</span>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          <span className="text-xs">Analyze</span>
                        </>
                      )}
                    </button>
                  ) : null}
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="delete-btn opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`upload-zone ${dragOver ? 'upload-zone-active' : ''}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <Upload size={40} className="mb-3 text-white/50" />
              <p className="text-white/70 text-sm font-medium">
                Drag & drop notes here
              </p>
              <p className="text-white/40 text-xs mt-1">
                or click to browse — PDF, JPG, PNG
              </p>
            </div>

            {uploading && (
              <div className="w-full max-w-xs mt-6">
                <div className="flex justify-between mb-1">
                  <span className="text-white/60 text-xs">Uploading...</span>
                  <span className="text-[#00ffd1] text-xs">{uploadProgress}%</span>
                </div>
                <div className="upload-progress-bar">
                  <div
                    className="upload-progress-fill"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {analyzingId === null && notes.some((n) => !n.analyzed) && (
              <div className="mt-6 text-center">
                <p className="text-white/40 text-xs">
                  After uploading, click "Analyze" to learn the senior's style
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {analyzingId && (
        <div className="analyzing-overlay">
          <AnimatedGhost size={48} />
          <p className="text-white/80 text-sm mt-4">
            {voiceProfile.seniorName} is reading your notes...
          </p>
          <div className="analyzing-bar mt-3 w-48">
            <div className="analyzing-bar-fill" />
          </div>
        </div>
      )}
    </GlassCard>
  );
}
