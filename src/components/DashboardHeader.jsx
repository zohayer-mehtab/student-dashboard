import React from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '../context/ThemeContext';
import { useStudents } from '../context/StudentContext'; // Imported context

const DashboardHeader = ({ title, tagline }) => {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useStudents(); // Grab favorites array

  return (
    <header className={`dashboard-header ${theme}`}>
      <div>
        <h1 className='dashboard-header__title'>{title}</h1>
        {/* Updated Tagline to show Favorite Count */}
        <p className='dashboard-header__tagline'>
          {tagline} | ⭐ {favorites.length} Favorites
        </p>
      </div>
      <nav className='dashboard-header__nav'>
        <a href='#dashboard' className='dashboard-header__link--active'>
          Dashboard
        </a>
        <a href='#directory' className='dashboard-header__link'>
          Directory
        </a>

        <button className='theme-toggle-btn' onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </nav>
    </header>
  );
};

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;
