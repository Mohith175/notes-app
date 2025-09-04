// src/components/EmptyNotes.js
import React from 'react';
import { Plus } from 'lucide-react';

const EmptyNotes = () => {
  return (
    <div className="text-center py-16">
      <div className="text-gray-400 mb-4">
        <Plus size={48} className="mx-auto" />
      </div>
      <h3 className="text-xl font-medium text-gray-500 mb-2">No notes yet</h3>
      <p className="text-gray-400">Create your first note to get started</p>
    </div>
  );
};

export default EmptyNotes;