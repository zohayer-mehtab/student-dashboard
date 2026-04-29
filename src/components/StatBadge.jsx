import React from 'react';
import PropTypes from 'prop-types';
import '../index.css';
const StatBadge = ({ label, value }) => {
  return (
    <div className='stat-badge'>
      <span className='stat-badge__label'>{label}:</span>
      <span className='stat-badge__value'>{value}</span>
    </div>
  );
};

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default StatBadge;
