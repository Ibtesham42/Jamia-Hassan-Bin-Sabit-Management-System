import React, { useState, useEffect } from 'react';
import { CreditCard, Download, Printer, Users, Filter } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Student } from '../types';
import { printElement } from '../utils/print';

const IdCardGenerator: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    class: '',
    session: '',
    status: 'Active'
  });
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const allStudents = LocalDatabase.getAllStudents();
    setStudents(allStudents);
  };

  const filteredStudents = students.filter(student => {
    const matchesClass = filters.class === '' || student.className === filters.class;
    const matchesSession = filters.session === '' || student.sessionYear === filters.session;
    const matchesStatus = student.status === filters.status;
    return matchesClass && matchesSession && matchesStatus;
  });

  const classes = [...new Set(students.map(s => s.className))].sort();
  const sessions = [...new Set(students.map(s => s.sessionYear))].sort().reverse();

  const handleStudentSelect = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedStudents.length === filteredStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filteredStudents.map(s => s.id));
    }
  };

  const generateBulkCards = () => {
    if (filteredStudents.length === 0) {
      alert('No students found with current filters');
      return;
    }
    generateIdCards(filteredStudents);
  };

  const generateSelectedCards = () => {
    if (selectedStudents.length === 0) {
      alert('No students selected');
      return;
    }
    const studentsToGenerate = students.filter(s => selectedStudents.includes(s.id));
    generateIdCards(studentsToGenerate);
  };

  const generateIdCards = (studentsForCards: Student[]) => {
    setShowPreview(true);
    // Wait for DOM to update, then print
    setTimeout(() => {
      printElement('id-cards-content', 'Student ID Cards');
    }, 500);
  };

  const renderIdCard = (student: Student) => (
    <div key={student.id} style={{ 
      pageBreakAfter: 'always', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      minHeight: '100vh',
      padding: '20px'
    }}>
      {/* Front Side */}
      <div style={{
        width: '350px',
        height: '220px',
        border: '2px solid #2c3e50',
        borderRadius: '15px',
        background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
        color: 'white',
        position: 'relative',
        marginRight: '20px',
        display: 'inline-block',
        verticalAlign: 'top'
      }}>
        {/* Front Header */}
        <div style={{
          textAlign: 'center',
          padding: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <img 
              src="/logo-placeholder.svg" 
              alt="School Logo" 
              style={{ width: '30px', height: '30px' }}
            />
            <div>
              <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>
                Jamia Hassan Bin Sabit (RZ.)
              </h3>
              <p style={{ margin: 0, fontSize: '10px', opacity: 0.9 }}>
                Student Identity Card
              </p>
            </div>
          </div>
        </div>

        {/* Front Content */}
        <div style={{ padding: '15px' }}>
          <div style={{ display: 'flex', gap: '15px' }}>
            {/* Photo Placeholder */}
            <div style={{
              width: '80px',
              height: '90px',
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.3)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              textAlign: 'center'
            }}>
              STUDENT<br />PHOTO
            </div>

            {/* Student Info */}
            <div style={{ flex: 1, fontSize: '12px' }}>
              <div style={{ marginBottom: '8px' }}>
                <strong style={{ fontSize: '14px' }}>
                  {student.firstName} {student.lastName}
                </strong>
              </div>
              <div style={{ marginBottom: '5px' }}>
                <strong>Roll No:</strong> {student.rollNumber}
              </div>
              <div style={{ marginBottom: '5px' }}>
                <strong>Class:</strong> {student.className}
              </div>
              <div style={{ marginBottom: '5px' }}>
                <strong>Session:</strong> {student.sessionYear}
              </div>
              <div style={{ marginBottom: '5px' }}>
                <strong>Father:</strong> {student.fatherName}
              </div>
              <div>
                <strong>Mother:</strong> {student.motherName}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div style={{ 
            marginTop: '10px', 
            fontSize: '10px',
            borderTop: '1px solid rgba(255,255,255,0.3)',
            paddingTop: '8px'
          }}>
            <strong>Contact:</strong> {student.phoneNumber}
          </div>
        </div>

        {/* Front Footer */}
        <div style={{
          position: 'absolute',
          bottom: '8px',
          right: '10px',
          fontSize: '8px',
          opacity: 0.8
        }}>
          Valid: {student.sessionYear}
        </div>
      </div>

      {/* Back Side */}
      <div style={{
        width: '350px',
        height: '220px',
        border: '2px solid #2c3e50',
        borderRadius: '15px',
        background: 'white',
        color: '#2c3e50',
        position: 'relative',
        display: 'inline-block',
        verticalAlign: 'top'
      }}>
        {/* Back Header */}
        <div style={{
          background: '#ecf0f1',
          textAlign: 'center',
          padding: '8px',
          borderTopLeftRadius: '13px',
          borderTopRightRadius: '13px',
          borderBottom: '1px solid #bdc3c7'
        }}>
          <h4 style={{ margin: 0, fontSize: '12px', fontWeight: '600' }}>
            STUDENT INFORMATION
          </h4>
        </div>

        {/* Back Content */}
        <div style={{ padding: '15px', fontSize: '11px' }}>
          <div style={{ marginBottom: '8px' }}>
            <strong>Full Name:</strong><br />
            {student.firstName} {student.lastName}
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            <strong>Date of Birth:</strong> {new Date(student.dateOfBirth).toLocaleDateString('en-IN')}
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            <strong>Gender:</strong> {student.gender}
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            <strong>Aadhar Number:</strong> {student.aadharNumber}
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            <strong>Address:</strong><br />
            {student.address}
          </div>
          
          <div style={{ marginBottom: '8px' }}>
            <strong>Pincode:</strong> {student.pincode}
          </div>
        </div>

        {/* School Address */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '15px',
          right: '15px',
          fontSize: '9px',
          textAlign: 'center',
          borderTop: '1px solid #bdc3c7',
          paddingTop: '8px',
          color: '#7f8c8d'
        }}>
          <strong>School Address:</strong><br />
          Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar
        </div>
      </div>
    </div>
  );

  const studentsForCards = showPreview 
    ? (selectedStudents.length > 0 
        ? students.filter(s => selectedStudents.includes(s.id))
        : filteredStudents)
    : [];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">ID Card Generator</h1>
        <p className="page-subtitle">Generate student ID cards with front and back design</p>
      </div>

      {!showPreview ? (
        <>
          {/* Filters */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Filter size={16} />
                Filter Students
              </h3>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Class</label>
                  <select
                    className="form-select"
                    value={filters.class}
                    onChange={(e) => setFilters(prev => ({ ...prev, class: e.target.value }))}
                  >
                    <option value="">All Classes</option>
                    {classes.map(className => (
                      <option key={className} value={className}>{className}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Session</label>
                  <select
                    className="form-select"
                    value={filters.session}
                    onChange={(e) => setFilters(prev => ({ ...prev, session: e.target.value }))}
                  >
                    <option value="">All Sessions</option>
                    {sessions.map(session => (
                      <option key={session} value={session}>{session}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Students List */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">
                Students for ID Cards ({filteredStudents.length})
                {selectedStudents.length > 0 && ` - ${selectedStudents.length} selected`}
              </h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  className="btn btn-secondary"
                  onClick={generateBulkCards}
                  disabled={filteredStudents.length === 0}
                >
                  <Users size={16} />
                  Generate All Cards ({filteredStudents.length})
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={generateSelectedCards}
                  disabled={selectedStudents.length === 0}
                >
                  <CreditCard size={16} />
                  Generate Selected Cards ({selectedStudents.length})
                </button>
              </div>
            </div>

            <div className="card-content">
              {filteredStudents.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedStudents.length === filteredStudents.length}
                      onChange={handleSelectAll}
                    />
                    Select All Students
                  </label>
                </div>
              )}

              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th style={{ width: '50px' }}>Select</th>
                      <th>Roll Number</th>
                      <th>Name</th>
                      <th>Class</th>
                      <th>Session</th>
                      <th>Father's Name</th>
                      <th>Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedStudents.includes(student.id)}
                            onChange={() => handleStudentSelect(student.id)}
                          />
                        </td>
                        <td style={{ fontWeight: '500' }}>{student.rollNumber}</td>
                        <td>{student.firstName} {student.lastName}</td>
                        <td>{student.className}</td>
                        <td>{student.sessionYear}</td>
                        <td>{student.fatherName}</td>
                        <td>{student.phoneNumber}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredStudents.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                    No students found matching the current filters.
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* ID Cards Preview and Print */
        <div>
          <div className="card no-print" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h3 className="card-title">ID Cards Preview</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-primary" onClick={() => printElement('id-cards-content', 'Student ID Cards')}>
                  <Printer size={16} />
                  Print ID Cards
                </button>
                <button className="btn btn-secondary" onClick={() => setShowPreview(false)}>
                  Back to Selection
                </button>
              </div>
            </div>
          </div>

          <div id="id-cards-content" style={{ background: 'white' }}>
            {studentsForCards.map(student => renderIdCard(student))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IdCardGenerator;
