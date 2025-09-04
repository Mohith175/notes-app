// src/components/NotesList.js
import React from 'react';
import { Plus } from 'lucide-react';
import NoteCard from './NoteCard';
import EmptyNotes from './EmptyNotes';

const NotesList = ({ notes, setCurrentView, onEdit, onShare, onDelete }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">My Notes</h2>
        <button
          onClick={() => setCurrentView('create-note')}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={20} />
          New Note
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onShare={onShare}
            onDelete={onDelete}
          />
        ))}
      </div>

      {notes.length === 0 && <EmptyNotes />}
    </div>
  );
};

export default NotesList;