import React from 'react';
import Cell from './Cell';

const Grid = ({ gridData, rows, cols, onCellClick }) => {
  return (
    <div className="grid-container">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 30px)`,
        }}
      >
        {gridData.map((row, rowIndex) =>
          row.map((cellType, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              row={rowIndex}
              col={colIndex}
              type={cellType}
              onClick={onCellClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Grid;
