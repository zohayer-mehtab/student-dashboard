import React, { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

const MOCK_DATA = [
  {
    id: '1001',
    name: 'Alice Johnson',
    major: 'Computer Science',
    gpa: 3.9,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    courses: ['React', 'UI/UX'],
  },
  {
    id: '1002',
    name: 'Bob Smith',
    major: 'Information Systems',
    gpa: 3.4,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    courses: ['Databases'],
  },
];

export const StudentProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [isLoading, setIsLoading] = useState(true);

  // Load students and favorites from localStorage, fallback to MOCK_DATA
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : MOCK_DATA;
  });

  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem('favorites');
    return savedFavs ? JSON.parse(savedFavs) : [];
  });

  // Simulated API Fetch (1.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Sync to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [students, favorites]);

  const addStudent = (student) => setStudents((prev) => [...prev, student]);

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id)); // Clean up favorites
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addStudent,
        removeStudent,
        isLoading, // Exposed to the grid
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => useContext(StudentContext);
