import React, { useState, useEffect } from 'react';
import { ArrowUp, Check, Users, Filter, AlertCircle, CheckCircle } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Student } from '../types';

const StudentPromotion: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    currentClass: '',
    currentSession: '',
    status: 'Active'
  });
  const [promotionData, setPromotionData] = useState({
    newClass: '',
    newSession: new Date().getFullYear().toString(),
    updateFees: false,
    newFees: 0,
    newHostelFees: 0
  });
  const [promotionResult, setPromotionResult] = useState<{ success: boolean; message: string; count: number } | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const allStudents = LocalDatabase.getAllStudents();
    setStudents(allStudents);
  };

  const filteredStudents = students.filter(student => {
    const matchesClass = filters.currentClass === '' || student.className === filters.currentClass;
    const matchesSession = filters.currentSession === '' || student.sessionYear === filters.currentSession;
    const matchesStatus = student.status === filters.status;
    return matchesClass && matchesSession && matchesStatus;
  });

  const classes = [...new Set(students.map(s => s.className))].sort();
  const sessions = [...new Set(students.map(s => s.sessionYear))].sort().reverse();
  
  const currentYear = new Date().getFullYear();
  const availableSessions = [];
  for (let i = currentYear - 1; i <= currentYear + 2; i++) {
    availableSessions.push(i.toString());
  }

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

  const handleBulkPromotion = () => {
    if (filteredStudents.length === 0) {
      setPromotionResult({
        success: false,
        message: 'No students found with current filters',
        count: 0
      });
      return;
    }

    promoteStudents(filteredStudents.map(s => s.id));
  };

  const handleSelectedPromotion = () => {
    if (selectedStudents.length === 0) {
      setPromotionResult({
        success: false,
        message: 'No students selected for promotion',
        count: 0
      });
      return;
    }

    promoteStudents(selectedStudents);
  };

  const promoteStudents = (studentIds: string[]) => {
    if (!promotionData.newClass || !promotionData.newSession) {
      setPromotionResult({
        success: false,
        message: 'Please fill in all required promotion details',
        count: 0
      });
      return;
    }

    let promotedCount = 0;
    let errorCount = 0;

    studentIds.forEach(studentId => {
      const student = students.find(s => s.id === studentId);
      if (!student) return;

      try {
        const updateData: Partial<Student> = {
          className: promotionData.newClass,
          sessionYear: promotionData.newSession
        };

        if (promotionData.updateFees) {
          updateData.fees = promotionData.newFees;
          updateData.hostelFees = promotionData.newHostelFees;
          updateData.totalFees = promotionData.newFees + promotionData.newHostelFees;
        }

        LocalDatabase.updateStudent(studentId, updateData);
        promotedCount++;
      } catch (error) {
        errorCount++;
        console.error('Error promoting student:', error);
      }
    });

    setPromotionResult({
      success: errorCount === 0,
      message: `Promotion completed: ${promotedCount} students promoted successfully${errorCount > 0 ? `, ${errorCount} errors` : ''}`,
      count: promotedCount
    });

    // Reset selections and reload data
    setSelectedStudents([]);
    loadStudents();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Student Promotion</h1>
        <p className="page-subtitle">Promote students to new class and session</p>
      </div>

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
              <label className="form-label">Current Class</label>
              <select
                className="form-select"
                value={filters.currentClass}
                onChange={(e) => setFilters(prev => ({ ...prev, currentClass: e.target.value }))}
              >
                <option value="">All Classes</option>
                {classes.map(className => (
                  <option key={className} value={className}>{className}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Current Session</label>
              <select
                className="form-select"
                value={filters.currentSession}
                onChange={(e) => setFilters(prev => ({ ...prev, currentSession: e.target.value }))}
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
                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as 'Active' | 'Inactive' }))}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Promotion Settings */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowUp size={16} />
            Promotion Settings
          </h3>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">New Class *</label>
              <input
                type="text"
                className="form-input"
                value={promotionData.newClass}
                onChange={(e) => setPromotionData(prev => ({ ...prev, newClass: e.target.value }))}
                placeholder="e.g., 11th Science, 12th Commerce"
              />
            </div>
            <div className="form-group">
              <label className="form-label">New Session *</label>
              <select
                className="form-select"
                value={promotionData.newSession}
                onChange={(e) => setPromotionData(prev => ({ ...prev, newSession: e.target.value }))}
              >
                {availableSessions.map(session => (
                  <option key={session} value={session}>{session}</option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={promotionData.updateFees}
                  onChange={(e) => setPromotionData(prev => ({ ...prev, updateFees: e.target.checked }))}
                />
                Update fee structure for promoted students
              </label>
            </div>
            {promotionData.updateFees && (
              <>
                <div className="form-group">
                  <label className="form-label">New Monthly Fees (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={promotionData.newFees}
                    onChange={(e) => setPromotionData(prev => ({ ...prev, newFees: Number(e.target.value) }))}
                    placeholder="Enter new monthly fees"
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">New Hostel Fees (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={promotionData.newHostelFees}
                    onChange={(e) => setPromotionData(prev => ({ ...prev, newHostelFees: Number(e.target.value) }))}
                    placeholder="Enter new hostel fees"
                    min="0"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            Students for Promotion ({filteredStudents.length})
            {selectedStudents.length > 0 && ` - ${selectedStudents.length} selected`}
          </h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className="btn btn-secondary"
              onClick={handleBulkPromotion}
              disabled={filteredStudents.length === 0}
            >
              <Users size={16} />
              Promote All Filtered ({filteredStudents.length})
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleSelectedPromotion}
              disabled={selectedStudents.length === 0}
            >
              <Check size={16} />
              Promote Selected ({selectedStudents.length})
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
                  <th>Current Class</th>
                  <th>Current Session</th>
                  <th>Current Fees</th>
                  <th>Status</th>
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
                    <td>₹{student.totalFees.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`status-${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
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

      {/* Promotion Result */}
      {promotionResult && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {promotionResult.success ? (
                <CheckCircle size={20} color="#27ae60" />
              ) : (
                <AlertCircle size={20} color="#e74c3c" />
              )}
              Promotion Result
            </h3>
          </div>
          <div className="card-content">
            <p style={{ 
              color: promotionResult.success ? '#27ae60' : '#e74c3c',
              fontWeight: '500',
              marginBottom: '1rem'
            }}>
              {promotionResult.message}
            </p>
            {promotionResult.success && promotionResult.count > 0 && (
              <div style={{ background: '#d5f4e6', padding: '1rem', borderRadius: '4px' }}>
                <strong>Promotion Summary:</strong>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
                  <li>Students promoted: {promotionResult.count}</li>
                  <li>New class: {promotionData.newClass}</li>
                  <li>New session: {promotionData.newSession}</li>
                  {promotionData.updateFees && (
                    <li>Fees updated: Monthly ₹{promotionData.newFees.toLocaleString('en-IN')}, Hostel ₹{promotionData.newHostelFees.toLocaleString('en-IN')}</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentPromotion;
