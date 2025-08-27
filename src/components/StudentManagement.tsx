import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Student } from '../types';
import StudentForm from './StudentForm';
import StudentDetails from './StudentDetails';

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const allStudents = LocalDatabase.getAllStudents();
    setStudents(allStudents);
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.fatherName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClass = selectedClass === '' || student.className === selectedClass;
    
    return matchesSearch && matchesClass;
  });

  const classes = [...new Set(students.map(s => s.className))].sort();

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowDetails(true);
  };

  const handleDeleteStudent = (student: Student) => {
    if (window.confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
      LocalDatabase.deleteStudent(student.id);
      loadStudents();
    }
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    setEditingStudent(null);
    loadStudents();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Student Management</h1>
        <p className="page-subtitle">Manage student registrations and information</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Students ({filteredStudents.length})</h3>
          <button className="btn btn-primary" onClick={handleAddStudent}>
            <Plus size={16} />
            Add New Student
          </button>
        </div>

        <div className="card-content">
          <div className="search-filters">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7f8c8d' }} />
              <input
                type="text"
                placeholder="Search by name, roll number, or father's name..."
                className="search-input"
                style={{ paddingLeft: '40px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="form-select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">All Classes</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Name</th>
                  <th>Father's Name</th>
                  <th>Class</th>
                  <th>Phone</th>
                  <th>Fees</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td style={{ fontWeight: '500' }}>{student.rollNumber}</td>
                    <td>{student.firstName} {student.lastName}</td>
                    <td>{student.fatherName}</td>
                    <td>{student.className}</td>
                    <td>{student.phoneNumber}</td>
                    <td>₹{student.totalFees.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`status-${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon"
                          onClick={() => handleViewStudent(student)}
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => handleEditStudent(student)}
                          title="Edit"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => handleDeleteStudent(student)}
                          title="Delete"
                          style={{ color: '#e74c3c' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                {searchTerm || selectedClass ? 'No students found matching the search criteria.' : 'No students registered yet.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <StudentForm
          student={editingStudent}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      {showDetails && selectedStudent && (
        <StudentDetails
          student={selectedStudent}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default StudentManagement;
