import React, { useState, useEffect } from 'react';
import { Plus, Search, Eye, Receipt, Filter } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { FeeRecord, Student } from '../types';
import FeeForm from './FeeForm';
import FeeReceipt from './FeeReceipt';

const FeeManagement: React.FC = () => {
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<FeeRecord | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allFeeRecords = LocalDatabase.getAllFeeRecords();
    const allStudents = LocalDatabase.getAllStudents();
    setFeeRecords(allFeeRecords);
    setStudents(allStudents);
  };

  const filteredRecords = feeRecords.filter(record => {
    const matchesSearch = 
      record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.className.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || record.status === statusFilter;
    const matchesClass = classFilter === '' || record.className === classFilter;
    
    return matchesSearch && matchesStatus && matchesClass;
  });

  const classes = [...new Set(students.map(s => s.className))].sort();
  
  const totalCollected = feeRecords
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.totalFees, 0);
  
  const pendingAmount = feeRecords
    .filter(f => f.status === 'Pending')
    .reduce((sum, f) => sum + f.totalFees, 0);

  const handleAddFee = () => {
    setShowForm(true);
  };

  const handleViewReceipt = (record: FeeRecord) => {
    setSelectedRecord(record);
    setShowReceipt(true);
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    loadData();
  };

  const handleFormCancel = () => {
    setShowForm(false);
  };

  const getPaymentModeDisplay = (record: FeeRecord) => {
    switch (record.paymentMode) {
      case 'Online':
        return `Online (${record.transactionId || 'N/A'})`;
      case 'Bank':
        return `Bank (${record.bankDetails || 'N/A'})`;
      case 'Cash':
        return 'Cash';
      default:
        return record.paymentMode;
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Fee Management</h1>
        <p className="page-subtitle">Track and manage student fee payments</p>
      </div>

      {/* Statistics Cards */}
      <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#27ae60', margin: 0 }}>
              ₹{totalCollected.toLocaleString('en-IN')}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Total Collected</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#e74c3c', margin: 0 }}>
              ₹{pendingAmount.toLocaleString('en-IN')}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Pending Amount</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#3498db', margin: 0 }}>
              {feeRecords.filter(f => f.status === 'Paid').length}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Paid Records</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#f39c12', margin: 0 }}>
              {feeRecords.filter(f => f.status === 'Pending').length}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Pending Records</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Fee Records ({filteredRecords.length})</h3>
          <button className="btn btn-primary" onClick={handleAddFee}>
            <Plus size={16} />
            Record Fee Payment
          </button>
        </div>

        <div className="card-content">
          <div className="search-filters">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7f8c8d' }} />
              <input
                type="text"
                placeholder="Search by student name, roll number, or class..."
                className="search-input"
                style={{ paddingLeft: '40px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Partial">Partial</option>
            </select>

            <select
              className="form-select"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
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
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Class</th>
                  <th>Month/Year</th>
                  <th>Amount</th>
                  <th>Payment Mode</th>
                  <th>Payment Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td style={{ fontWeight: '500' }}>{record.studentName}</td>
                    <td>{record.rollNumber}</td>
                    <td>{record.className}</td>
                    <td>{record.month} {record.year}</td>
                    <td>₹{record.totalFees.toLocaleString('en-IN')}</td>
                    <td>{getPaymentModeDisplay(record)}</td>
                    <td>{new Date(record.paymentDate).toLocaleDateString('en-IN')}</td>
                    <td>
                      <span className={`status-${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon"
                          onClick={() => handleViewReceipt(record)}
                          title="View Receipt"
                        >
                          <Receipt size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredRecords.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                {searchTerm || statusFilter || classFilter ? 'No fee records found matching the search criteria.' : 'No fee records available.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <FeeForm
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          students={students}
        />
      )}

      {showReceipt && selectedRecord && (
        <FeeReceipt
          record={selectedRecord}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
};

export default FeeManagement;
