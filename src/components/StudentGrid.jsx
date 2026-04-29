import React, { useEffect } from 'react';
import { useStudents } from '../context/StudentContext';
import StudentCard from './StudentCard';

const StudentGrid = () => {
  const context = useStudents();

  if (!context)
    return <div className='error-msg'>Context not found! Check Provider.</div>;

  const {
    students = [],
    searchQuery = '',
    sortBy = 'default',
    isLoading,
  } = context;

  const filteredAndSorted = students
    .filter(
      (s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.major.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'gpa') return b.gpa - a.gpa;
      return 0;
    });

  // Dynamic Document Title
  useEffect(() => {
    document.title = `Dashboard — ${filteredAndSorted.length} Students`;
  }, [filteredAndSorted.length]);

  // Handle Simulated API Loading
  if (isLoading) {
    return (
      <div className='loading-state'>
        <h3>Loading students...</h3>
      </div>
    );
  }

  return (
    <div className='student-grid'>
      {filteredAndSorted.length > 0 ? (
        filteredAndSorted.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))
      ) : (
        <p className='no-results'>No students found matching your search.</p>
      )}
    </div>
  );
};

export default StudentGrid;
