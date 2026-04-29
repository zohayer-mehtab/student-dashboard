import React from 'react';
import { useStudents } from '../context/StudentContext';

const SortControls = () => {
  const { sortBy, setSortBy } = useStudents();

  return (
    <div className='sort-controls'>
      <span className='sort-controls__label'>Sort By:</span>

      <button
        className={`sort-btn ${sortBy === 'default' ? 'sort-btn--active' : ''}`}
        onClick={() => setSortBy('default')}
      >
        Default
      </button>

      <button
        className={`sort-btn ${sortBy === 'name' ? 'sort-btn--active' : ''}`}
        onClick={() => setSortBy('name')}
      >
        Name (A-Z)
      </button>

      <button
        className={`sort-btn ${sortBy === 'gpa' ? 'sort-btn--active' : ''}`}
        onClick={() => setSortBy('gpa')}
      >
        GPA (High-Low)
      </button>
    </div>
  );
};

export default SortControls;
