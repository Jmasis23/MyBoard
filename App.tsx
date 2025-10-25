
import React, { useState, useCallback } from 'react';
import { ListType } from './types';
import { INITIAL_BOARD_DATA } from './constants';
import Board from './components/Board';
import Header from './components/Header';

const App: React.FC = () => {
  const [boardData, setBoardData] = useState<ListType[]>(INITIAL_BOARD_DATA);

  const handleAddList = useCallback((title: string) => {
    if (title.trim() === '') return;
    const newList: ListType = {
      id: `list-${Date.now()}`,
      title,
      cards: [],
    };
    setBoardData((prevData) => [...prevData, newList]);
  }, []);

  const handleAddCard = useCallback((listId: string, content: string) => {
    if (content.trim() === '') return;
    const newCard = {
      id: `card-${Date.now()}`,
      content,
    };
    setBoardData((prevData) =>
      prevData.map((list) =>
        list.id === listId
          ? { ...list, cards: [...list.cards, newCard] }
          : list
      )
    );
  }, []);
  
  const handleMoveCard = useCallback((cardId: string, sourceListId: string, destListId: string) => {
    let cardToMove;
    const updatedBoard = [...boardData];
    
    // Find and remove card from source list
    const sourceList = updatedBoard.find(list => list.id === sourceListId);
    if (sourceList) {
      const cardIndex = sourceList.cards.findIndex(card => card.id === cardId);
      if (cardIndex > -1) {
        [cardToMove] = sourceList.cards.splice(cardIndex, 1);
      }
    }
    
    // Add card to destination list
    if (cardToMove) {
      const destList = updatedBoard.find(list => list.id === destListId);
      if (destList) {
        destList.cards.push(cardToMove);
      }
    }

    setBoardData(updatedBoard);
  }, [boardData]);

  const handleDeleteCard = useCallback((listId: string, cardId: string) => {
    setBoardData(prevData =>
      prevData.map(list =>
        list.id === listId
          ? { ...list, cards: list.cards.filter(card => card.id !== cardId) }
          : list
      )
    );
  }, []);

  const handleDeleteList = useCallback((listId: string) => {
    setBoardData(prevData => prevData.filter(list => list.id !== listId));
  }, []);
  
  const handleUpdateListTitle = useCallback((listId: string, newTitle: string) => {
    if (newTitle.trim() === '') return;
    setBoardData(prevData =>
      prevData.map(list =>
        list.id === listId ? { ...list, title: newTitle } : list
      )
    );
  }, []);
  
  const handleUpdateCardContent = useCallback((listId: string, cardId: string, newContent: string) => {
    if (newContent.trim() === '') return;
    setBoardData(prevData =>
      prevData.map(list =>
        list.id === listId
          ? {
              ...list,
              cards: list.cards.map(card =>
                card.id === cardId ? { ...card, content: newContent } : card
              ),
            }
          : list
      )
    );
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white font-sans">
      <Header />
      <Board
        lists={boardData}
        onAddList={handleAddList}
        onAddCard={handleAddCard}
        onMoveCard={handleMoveCard}
        onDeleteCard={handleDeleteCard}
        onDeleteList={handleDeleteList}
        onUpdateListTitle={handleUpdateListTitle}
        onUpdateCardContent={handleUpdateCardContent}
      />
    </div>
  );
};

export default App;
