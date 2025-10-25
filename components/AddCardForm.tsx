
import React, { useState } from 'react';
import { PlusIcon } from './Icons';

interface AddCardFormProps {
  listId: string;
  onAddCard: (listId: string, content: string) => void;
}

const AddCardForm: React.FC<AddCardFormProps> = ({ listId, onAddCard }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCard(listId, content);
    setContent('');
    setIsEditing(false);
  };
  
  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="w-full flex items-center p-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
      >
        <PlusIcon className="w-5 h-5 mr-2" />
        Add a card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter a title for this card..."
        autoFocus
        onBlur={() => { if(!content) setIsEditing(false) }}
        className="w-full bg-gray-600 rounded p-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        rows={3}
      />
      <div className="flex items-center mt-2">
        <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm font-semibold transition-colors">
          Add Card
        </button>
        <button type="button" onClick={() => setIsEditing(false)} className="ml-2 text-gray-400 hover:text-white text-lg">
          ✕
        </button>
      </div>
    </form>
  );
};

export default AddCardForm;
