
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-4 bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50">
      <h1 className="text-2xl font-bold text-white tracking-wider">
        Kanban Task Board
      </h1>
    </header>
  );
};

export default Header;
