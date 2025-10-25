
import React from 'react';
import { ListType } from '../types';
import List from './List';
import AddListForm from './AddListForm';

interface BoardProps {
  lists: ListType[];
  onAddList: (title: string) => void;
  onAddCard: (listId: string, content: string) => void;
  onMoveCard: (cardId: string, sourceListId: string, destListId: string) => void;
  onDeleteCard: (listId: string, cardId: string) => void;
  onDeleteList: (listId: string) => void;
  onUpdateListTitle: (listId: string, newTitle: string) => void;
  onUpdateCardContent: (listId: string, cardId: string, newContent: string) => void;
}

const Board: React.FC<BoardProps> = ({
  lists,
  onAddList,
  onAddCard,
  onMoveCard,
  onDeleteCard,
  onDeleteList,
  onUpdateListTitle,
  onUpdateCardContent
}) => {
  return (
    <main className="flex-1 overflow-x-auto overflow-y-hidden p-4">
      <div className="flex space-x-4 h-full">
        {lists.map((list) => (
          <List
            key={list.id}
            list={list}
            onAddCard={onAddCard}
            onMoveCard={onMoveCard}
            onDeleteCard={onDeleteCard}
            onDeleteList={onDeleteList}
            onUpdateListTitle={onUpdateListTitle}
            onUpdateCardContent={onUpdateCardContent}
          />
        ))}
        <div className="flex-shrink-0 w-72">
          <AddListForm onAddList={onAddList} />
        </div>
      </div>
    </main>
  );
};

export default Board;
