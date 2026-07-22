import { useState } from 'react';
import { LogOut, Settings, Plus, X, BookOpen } from 'lucide-react';
import GlassCard from './GlassCard';
import GlassButton from './GlassButton';
import GlassInput from './GlassInput';
import { useAuth } from '@/hooks/useAuth';
import type { Subject } from '@/types';

interface SidebarProps {
  subjects: Subject[];
  activeSubjectId: string;
  onSelectSubject: (id: string) => void;
  onAddSubject: (name: string, seniorName: string) => void;
  onSignOut: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  subjects,
  activeSubjectId,
  onSelectSubject,
  onAddSubject,
  onSignOut,
  isOpen,
  onClose,
}: SidebarProps) {
  const { user } = useAuth();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSenior, setNewSenior] = useState('');

  const handleAdd = () => {
    if (newName.trim() && newSenior.trim()) {
      onAddSubject(newName.trim(), newSenior.trim());
      setNewName('');
      setNewSenior('');
      setShowAdd(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`sidebar-container ${isOpen ? 'sidebar-open' : ''}`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👻</span>
            <span className="text-lg font-bold text-white">Ghost Professor</span>
          </div>
          <button onClick={onClose} className="md:hidden text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <GlassCard className="p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff5c7a] to-[#8a5cff] flex items-center justify-center text-white font-bold text-lg">
              {user?.name?.charAt(0).toUpperCase() || 'S'}
            </div>
            <div className="overflow-hidden">
              <p className="text-white font-medium truncate">{user?.name || 'Student'}</p>
              <p className="text-white/50 text-sm truncate">{user?.email}</p>
            </div>
          </div>
        </GlassCard>

        <div className="mb-2 flex items-center justify-between">
          <span className="text-white/50 text-xs font-semibold uppercase tracking-wider">
            My Subjects
          </span>
        </div>

        <div className="flex flex-col gap-2 mb-4">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => {
                onSelectSubject(subject.id);
                onClose();
              }}
              className={`subject-pill ${subject.id === activeSubjectId ? 'subject-pill-active' : ''}`}
            >
              <span className="text-lg">{subject.icon}</span>
              <span className="text-sm font-medium truncate">{subject.name}</span>
            </button>
          ))}
        </div>

        {showAdd ? (
          <GlassCard className="p-4 mb-4">
            <GlassInput
              placeholder="Subject name"
              value={newName}
              onChange={setNewName}
              className="mb-3"
            />
            <GlassInput
              placeholder="Senior's name"
              value={newSenior}
              onChange={setNewSenior}
              className="mb-3"
            />
            <div className="flex gap-2">
              <GlassButton onClick={handleAdd} variant="gradient" className="flex-1 text-sm">
                Add
              </GlassButton>
              <GlassButton onClick={() => setShowAdd(false)} variant="ghost" className="text-sm">
                Cancel
              </GlassButton>
            </div>
          </GlassCard>
        ) : (
          <button
            onClick={() => setShowAdd(true)}
            className="add-subject-btn"
          >
            <Plus size={18} />
            <span>Add New Subject</span>
          </button>
        )}

        <div className="mt-auto pt-6 flex flex-col gap-2">
          <button className="sidebar-action-btn">
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <button onClick={onSignOut} className="sidebar-action-btn hover:text-[#ff5c7a]">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
