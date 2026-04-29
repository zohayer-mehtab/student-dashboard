import React from 'react';
import PropTypes from 'prop-types'; // Imported PropTypes
import { useStudents } from '../context/StudentContext';
import StatBadge from './StatBadge';
import CourseTag from './CourseTag';

const StudentCard = ({ name, id, avatar, gpa, major, courses = [] }) => {
  const { removeStudent, toggleFavorite, favorites } = useStudents();
  const isFavorite = favorites.includes(id);

  const getTagColor = (index) => {
    const colors = ['#4f46e5', '#0891b2', '#059669', '#d97706'];
    return colors[index % colors.length];
  };

  return (
    <div
      className={`student-card ${isFavorite ? 'student-card--favorite' : ''}`}
    >
      <div className='student-card__header'>
        <img src={avatar} alt={name} className='student-card__avatar' />
        <button
          className={`fav-btn ${isFavorite ? 'fav-btn--active' : ''}`}
          onClick={() => toggleFavorite(id)}
        >
          {isFavorite ? '★' : '☆'}
        </button>
        <div>
          <h3 className='student-card__name'>{name}</h3>
          <p className='student-card__major'>{major}</p>
        </div>
      </div>

      <div className='student-card__stats'>
        <StatBadge label='GPA' value={gpa.toFixed(1)} />
        <StatBadge label='ID' value={id} />
      </div>

      <div className='student-card__courses'>
        {courses.map((course, index) => (
          <CourseTag
            key={index}
            courseName={course}
            color={getTagColor(index)}
          />
        ))}
      </div>

      <button className='remove-btn' onClick={() => removeStudent(id)}>
        Remove Student
      </button>
    </div>
  );
};


StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string),
};

export default StudentCard;
