
import React, { useState } from 'react';
import { CardType } from '../types';
import { TrashIcon } from './Icons';

interface CardProps {
  card: CardType;
  listId: string;
  onDeleteCard: (listId: string, cardId: string) => void;
  onUpdateCardContent: (listId: string, cardId: string, newContent: string) => void;
}

const Card: React.FC<CardProps> = ({ card, listId, onDeleteCard, onUpdateCardContent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(card.content);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('cardId', card.id);
    e.dataTransfer.setData('sourceListId', listId);
  };
  
  const handleContentBlur = () => {
    setIsEditing(false);
    onUpdateCardContent(listId, card.id, content);
  };

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleContentBlur();
    }
  };
  
  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="bg-gray-700 p-3 rounded-md shadow-sm group cursor-grab hover:bg-gray-600 transition-colors relative"
    >
       {isEditing ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleContentBlur}
          onKeyDown={handleContentKeyDown}
          autoFocus
          className="w-full bg-gray-600 text-white rounded p-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows={3}
        />
      ) : (
        <p onClick={() => setIsEditing(true)} className="text-sm text-gray-300 break-words cursor-pointer">
            {card.content}
        </p>
      )}
      <button
        onClick={() => onDeleteCard(listId, card.id)}
        className="absolute top-1 right-1 p-1 rounded-full bg-gray-700 text-gray-500 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
      >
        <TrashIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Card;
