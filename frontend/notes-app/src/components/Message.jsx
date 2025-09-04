// src/components/Message.js
import React from 'react';

const Message = ({ error, success }) => {
  if (!error && !success) return null;
  
  return (
    <div className="max-w-4xl mx-auto px-4 pt-4">
      <div className={`p-4 rounded-lg ${error ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
        {error || success}
      </div>
    </div>
  );
};

export default Message;