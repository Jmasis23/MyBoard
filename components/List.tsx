
import React, { useState } from 'react';
import { ListType } from '../types';
import Card from './Card';
import AddCardForm from './AddCardForm';
import { TrashIcon } from './Icons';

interface ListProps {
  list: ListType;
  onAddCard: (listId: string, content: string) => void;
  onMoveCard: (cardId: string, sourceListId: string, destListId: string) => void;
  onDeleteCard: (listId: string, cardId: string) => void;
  onDeleteList: (listId: string) => void;
  onUpdateListTitle: (listId: string, newTitle: string) => void;
  onUpdateCardContent: (listId: string, cardId: string, newContent: string) => void;
}

const List: React.FC<ListProps> = ({
  list,
  onAddCard,
  onMoveCard,
  onDeleteCard,
  onDeleteList,
  onUpdateListTitle,
  onUpdateCardContent
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(list.title);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceListId = e.dataTransfer.getData('sourceListId');
    if (cardId && sourceListId !== list.id) {
      onMoveCard(cardId, sourceListId, list.id);
    }
    setIsDragOver(false);
  };
  
  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    onUpdateListTitle(list.id, title);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTitleBlur();
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragLeave={handleDragLeave}
      className={`flex flex-col flex-shrink-0 w-72 bg-gray-800 rounded-lg shadow-lg h-full transition-all duration-300 ${isDragOver ? 'bg-blue-800/50 ring-2 ring-blue-500' : ''}`}
    >
      <div className="flex justify-between items-center p-3 border-b border-gray-700">
        {isEditingTitle ? (
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            onKeyDown={handleTitleKeyDown}
            autoFocus
            className="w-full bg-gray-700 text-white rounded p-1 text-md font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : (
          <h2
            onClick={() => setIsEditingTitle(true)}
            className="text-md font-semibold text-gray-200 cursor-pointer w-full p-1"
          >
            {list.title}
          </h2>
        )}
        <button onClick={() => onDeleteList(list.id)} className="text-gray-500 hover:text-red-400 transition-colors p-1 rounded-full">
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {list.cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            listId={list.id}
            onDeleteCard={onDeleteCard}
            onUpdateCardContent={onUpdateCardContent}
          />
        ))}
         {isDragOver && <div className="h-16 bg-gray-700/50 rounded-lg border-2 border-dashed border-blue-500"/>}
      </div>
      <div className="p-2 mt-auto">
        <AddCardForm listId={list.id} onAddCard={onAddCard} />
      </div>
    </div>
  );
};

export default List;
