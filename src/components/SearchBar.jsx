import React from 'react';
import { useStudents } from '../context/StudentContext';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useStudents();

  return (
    <div className='search-container'>
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder='Search by name or major...'
        className='search-input'
      />
    </div>
  );
};

export default SearchBar;
