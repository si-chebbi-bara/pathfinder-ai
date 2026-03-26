import React from 'react';

const Cell = ({ row, col, type, onClick }) => {
  const getCellClass = () => {
    switch (type) {
      case 'start':
        return 'cell cell-start';
      case 'goal':
        return 'cell cell-goal';
      case 'obstacle':
        return 'cell cell-obstacle';
      case 'visited':
        return 'cell cell-visited';
      case 'path':
        return 'cell cell-path';
      default:
        return 'cell cell-empty';
    }
  };

  const getDisplayText = () => {
    switch (type) {
      case 'start':
        return 'S';
      case 'goal':
        return 'G';
      case 'obstacle':
        return '#';
      default:
        return '';
    }
  };

  return (
    <div className={getCellClass()} onClick={() => onClick(row, col)}>
      {getDisplayText()}
    </div>
  );
};

export default Cell;
