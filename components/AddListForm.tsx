
import React, { useState } from 'react';
import { PlusIcon } from './Icons';

interface AddListFormProps {
  onAddList: (title: string) => void;
}

const AddListForm: React.FC<AddListFormProps> = ({ onAddList }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddList(title);
    setTitle('');
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="w-full flex items-center justify-start p-3 bg-white/10 hover:bg-white/20 rounded-lg text-gray-300 transition-colors"
      >
        <PlusIcon className="w-5 h-5 mr-2" />
        Add another list
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-3 bg-gray-800 rounded-lg">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter list title..."
        autoFocus
        onBlur={() => setIsEditing(false)}
        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex items-center mt-2">
        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold transition-colors">
          Add List
        </button>
        <button type="button" onClick={() => setIsEditing(false)} className="ml-2 text-gray-400 hover:text-white">
          ✕
        </button>
      </div>
    </form>
  );
};

export default AddListForm;
