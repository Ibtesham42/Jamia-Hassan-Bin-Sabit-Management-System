import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Teacher } from '../types';
import TeacherForm from './TeacherForm';
import TeacherDetails from './TeacherDetails';

const TeacherManagement: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = () => {
    const allTeachers = LocalDatabase.getAllTeachers();
    setTeachers(allTeachers);
  };

  const filteredTeachers = teachers.filter(teacher => {
    const searchLower = searchTerm.toLowerCase();
    return (
      teacher.firstName.toLowerCase().includes(searchLower) ||
      teacher.lastName.toLowerCase().includes(searchLower) ||
      teacher.phoneNumber.includes(searchTerm)
    );
  });

  const handleAddTeacher = () => {
    setEditingTeacher(null);
    setShowForm(true);
  };

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setShowForm(true);
  };

  const handleViewTeacher = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setShowDetails(true);
  };

  const handleDeleteTeacher = (teacher: Teacher) => {
    if (window.confirm(`Are you sure you want to delete ${teacher.firstName} ${teacher.lastName}?`)) {
      LocalDatabase.deleteTeacher(teacher.id);
      loadTeachers();
    }
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    setEditingTeacher(null);
    loadTeachers();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTeacher(null);
  };

  const activeTeachers = teachers.filter(t => t.status === 'Active').length;
  const totalSalary = teachers
    .filter(t => t.status === 'Active')
    .reduce((sum, t) => sum + t.monthlySalary, 0);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Teacher Management</h1>
        <p className="page-subtitle">Manage teacher information and records</p>
      </div>

      {/* Statistics Cards */}
      <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#3498db', margin: 0 }}>
              {activeTeachers}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Active Teachers</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#27ae60', margin: 0 }}>
              ₹{totalSalary.toLocaleString('en-IN')}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Total Monthly Salary</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#f39c12', margin: 0 }}>
              {teachers.length}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Total Teachers</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Teachers ({filteredTeachers.length})</h3>
          <button className="btn btn-primary" onClick={handleAddTeacher}>
            <Plus size={16} />
            Add New Teacher
          </button>
        </div>

        <div className="card-content">
          <div className="search-filters">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7f8c8d' }} />
              <input
                type="text"
                placeholder="Search by name or phone number..."
                className="search-input"
                style={{ paddingLeft: '40px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone Number</th>
                  <th>Monthly Salary</th>
                  <th>Joining Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td style={{ fontWeight: '500' }}>
                      {teacher.firstName} {teacher.lastName}
                    </td>
                    <td>{teacher.phoneNumber}</td>
                    <td>₹{teacher.monthlySalary.toLocaleString('en-IN')}</td>
                    <td>{new Date(teacher.joiningDate).toLocaleDateString('en-IN')}</td>
                    <td>
                      <span className={`status-${teacher.status.toLowerCase()}`}>
                        {teacher.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon"
                          onClick={() => handleViewTeacher(teacher)}
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => handleEditTeacher(teacher)}
                          title="Edit"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => handleDeleteTeacher(teacher)}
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
            {filteredTeachers.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                {searchTerm ? 'No teachers found matching the search criteria.' : 'No teachers registered yet.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <TeacherForm
          teacher={editingTeacher}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      {showDetails && selectedTeacher && (
        <TeacherDetails
          teacher={selectedTeacher}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default TeacherManagement;
