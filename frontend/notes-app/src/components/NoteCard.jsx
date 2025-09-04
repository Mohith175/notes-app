// src/components/NoteCard.js
import React from 'react';
import { Trash2, Edit3, Share } from 'lucide-react';

const NoteCard = ({ note, onEdit, onShare, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <h3 className="font-semibold text-lg mb-3 text-gray-900 line-clamp-2">{note.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{note.content}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-400">v{note.version}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onShare(note.id)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Share"
          >
            <Share size={16} />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;