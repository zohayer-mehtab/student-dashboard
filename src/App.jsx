import React from 'react';
import { StudentProvider } from './context/StudentContext';
import { ThemeProvider } from './context/ThemeContext';
import DashboardHeader from './components/DashboardHeader';
import AddStudentForm from './components/AddStudentForm';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import StudentGrid from './components/StudentGrid';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <StudentProvider>
        <DashboardHeader
          title='Student Nexus'
          tagline='Manage student records with Global Context'
        />
        <main className='app-container'>
          <div className='dashboard-layout'>
            <aside className='sidebar'>
              <AddStudentForm />
              <SearchBar />
              <SortControls />
            </aside>
            <section className='content'>
              <StudentGrid />
            </section>
          </div>
        </main>
      </StudentProvider>
    </ThemeProvider>
  );
}

export default App;
