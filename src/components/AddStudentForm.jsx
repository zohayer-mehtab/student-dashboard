import React, { useState, useEffect } from 'react';
import { useStudents } from '../context/StudentContext';

const AddStudentForm = () => {
  const { addStudent, students } = useStudents();
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    major: '',
    gpa: '',
    courses: '',
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';

    if (!formData.id.trim() || isNaN(formData.id)) {
      newErrors.id = 'Valid numeric ID required';
    } else if (students.some((s) => s.id === formData.id)) {
      newErrors.id = 'ID already exists';
    }

    if (!formData.major.trim()) newErrors.major = 'Major is required';

    const gpaNum = parseFloat(formData.gpa);
    if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4) {
      newErrors.gpa = 'GPA must be 0 - 4.0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Process courses string into an array
      const courseArray = formData.courses
        ? formData.courses
            .split(',')
            .map((c) => c.trim())
            .filter((c) => c !== '')
        : [];

      addStudent({
        ...formData,
        courses: courseArray, // Now stored as an array
        gpa: parseFloat(formData.gpa),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`,
      });

      setFormData({ name: '', id: '', major: '', gpa: '', courses: '' });
      setShowSuccess(true);
    }
  };

  return (
    <div className='registration-form'>
      <h3>Register New Student</h3>
      {showSuccess && (
        <div className='success-msg'>✓ Student added successfully!</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <input
            className='form-input'
            placeholder='Full Name'
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <small className='form-error'>{errors.name}</small>}
        </div>

        <div className='form-group'>
          <input
            className='form-input'
            placeholder='Student ID'
            value={formData.id}
            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          />
          {errors.id && <small className='form-error'>{errors.id}</small>}
        </div>

        <div className='form-group'>
          <input
            className='form-input'
            placeholder='Major'
            value={formData.major}
            onChange={(e) =>
              setFormData({ ...formData, major: e.target.value })
            }
          />
          {errors.major && <small className='form-error'>{errors.major}</small>}
        </div>

        <div className='form-group'>
          <input
            className='form-input'
            placeholder='GPA (0.0 - 4.0)'
            value={formData.gpa}
            onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
          />
          {errors.gpa && <small className='form-error'>{errors.gpa}</small>}
        </div>

        <div className='form-group'>
          <input
            className='form-input'
            placeholder='Courses (e.g. Math, Physics)'
            value={formData.courses}
            onChange={(e) =>
              setFormData({ ...formData, courses: e.target.value })
            }
          />
        </div>

        <button type='submit' className='btn-primary'>
          Add Student
        </button>
      </form>
    </div>
  );
};

export default AddStudentForm;
