import React, { useState } from 'react';
import { X } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Student } from '../types';

interface FeeFormProps {
  onSubmit: () => void;
  onCancel: () => void;
  students: Student[];
}

const FeeForm: React.FC<FeeFormProps> = ({ onSubmit, onCancel, students }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    month: '',
    year: new Date().getFullYear().toString(),
    paymentMode: 'Cash' as 'Cash' | 'Online' | 'Bank',
    transactionId: '',
    bankDetails: '',
    paymentDate: new Date().toISOString().split('T')[0],
    status: 'Paid' as 'Paid' | 'Pending' | 'Partial',
    customAmount: '',
    useCustomAmount: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedStudent = students.find(s => s.id === formData.studentId);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.studentId) newErrors.studentId = 'Please select a student';
    if (!formData.month) newErrors.month = 'Please select a month';
    if (!formData.year) newErrors.year = 'Please select a year';
    if (!formData.paymentDate) newErrors.paymentDate = 'Payment date is required';
    
    if (formData.paymentMode === 'Online' && !formData.transactionId.trim()) {
      newErrors.transactionId = 'Transaction ID is required for online payments';
    }
    
    if (formData.paymentMode === 'Bank' && !formData.bankDetails.trim()) {
      newErrors.bankDetails = 'Bank details are required for bank payments';
    }

    if (formData.useCustomAmount && (!formData.customAmount || Number(formData.customAmount) <= 0)) {
      newErrors.customAmount = 'Custom amount must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (!selectedStudent) return;

    try {
      const amount = formData.useCustomAmount ? Number(formData.customAmount) : selectedStudent.totalFees;
      
      LocalDatabase.addFeeRecord({
        studentId: selectedStudent.id,
        studentName: `${selectedStudent.firstName} ${selectedStudent.lastName}`,
        rollNumber: selectedStudent.rollNumber,
        className: selectedStudent.className,
        monthlyFees: selectedStudent.fees,
        hostelFees: selectedStudent.hostelFees,
        totalFees: amount,
        paymentMode: formData.paymentMode,
        transactionId: formData.paymentMode === 'Online' ? formData.transactionId : undefined,
        bankDetails: formData.paymentMode === 'Bank' ? formData.bankDetails : undefined,
        paymentDate: formData.paymentDate,
        month: formData.month,
        year: formData.year,
        status: formData.status
      });

      onSubmit();
    } catch (error) {
      console.error('Error saving fee record:', error);
      alert('Error saving fee record. Please try again.');
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 2; i <= currentYear + 1; i++) {
    years.push(i.toString());
  }

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2 className="modal-title">Record Fee Payment</h2>
          <button className="btn-icon" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-content">
            <div className="form-grid">
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Select Student *</label>
                <select
                  name="studentId"
                  className={`form-select ${errors.studentId ? 'error' : ''}`}
                  value={formData.studentId}
                  onChange={handleChange}
                >
                  <option value="">Choose a student...</option>
                  {students
                    .filter(s => s.status === 'Active')
                    .sort((a, b) => a.rollNumber.localeCompare(b.rollNumber))
                    .map(student => (
                      <option key={student.id} value={student.id}>
                        {student.rollNumber} - {student.firstName} {student.lastName} ({student.className})
                      </option>
                    ))}
                </select>
                {errors.studentId && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.studentId}</span>}
              </div>

              {selectedStudent && (
                <div className="card" style={{ gridColumn: '1 / -1', marginBottom: '1rem' }}>
                  <div className="card-content" style={{ padding: '1rem' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Student Details</h4>
                    <div className="form-grid">
                      <div>
                        <strong>Name:</strong> {selectedStudent.firstName} {selectedStudent.lastName}
                      </div>
                      <div>
                        <strong>Class:</strong> {selectedStudent.className}
                      </div>
                      <div>
                        <strong>Monthly Fees:</strong> ₹{selectedStudent.fees.toLocaleString('en-IN')}
                      </div>
                      <div>
                        <strong>Hostel Fees:</strong> ₹{selectedStudent.hostelFees.toLocaleString('en-IN')}
                      </div>
                      <div>
                        <strong>Total Fees:</strong> ₹{selectedStudent.totalFees.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Month *</label>
                <select
                  name="month"
                  className={`form-select ${errors.month ? 'error' : ''}`}
                  value={formData.month}
                  onChange={handleChange}
                >
                  <option value="">Select month...</option>
                  {months.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
                {errors.month && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.month}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Year *</label>
                <select
                  name="year"
                  className={`form-select ${errors.year ? 'error' : ''}`}
                  value={formData.year}
                  onChange={handleChange}
                >
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {errors.year && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.year}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Payment Mode *</label>
                <select
                  name="paymentMode"
                  className="form-select"
                  value={formData.paymentMode}
                  onChange={handleChange}
                >
                  <option value="Cash">Cash</option>
                  <option value="Online">Online</option>
                  <option value="Bank">Bank</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Status *</label>
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                </select>
              </div>

              {formData.paymentMode === 'Online' && (
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">UPI Transaction ID *</label>
                  <input
                    type="text"
                    name="transactionId"
                    className={`form-input ${errors.transactionId ? 'error' : ''}`}
                    value={formData.transactionId}
                    onChange={handleChange}
                    placeholder="Enter UPI transaction ID"
                  />
                  {errors.transactionId && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.transactionId}</span>}
                </div>
              )}

              {formData.paymentMode === 'Bank' && (
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Bank Details *</label>
                  <textarea
                    name="bankDetails"
                    className={`form-input ${errors.bankDetails ? 'error' : ''}`}
                    value={formData.bankDetails}
                    onChange={handleChange}
                    placeholder="Enter bank details (e.g., check number, bank name, etc.)"
                    rows={3}
                  />
                  {errors.bankDetails && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.bankDetails}</span>}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Payment Date *</label>
                <input
                  type="date"
                  name="paymentDate"
                  className={`form-input ${errors.paymentDate ? 'error' : ''}`}
                  value={formData.paymentDate}
                  onChange={handleChange}
                />
                {errors.paymentDate && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.paymentDate}</span>}
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    name="useCustomAmount"
                    checked={formData.useCustomAmount}
                    onChange={handleChange}
                  />
                  Use custom amount (different from standard fees)
                </label>
              </div>

              {formData.useCustomAmount && (
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Custom Amount (₹) *</label>
                  <input
                    type="number"
                    name="customAmount"
                    className={`form-input ${errors.customAmount ? 'error' : ''}`}
                    value={formData.customAmount}
                    onChange={handleChange}
                    placeholder="Enter custom amount"
                    min="0"
                  />
                  {errors.customAmount && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.customAmount}</span>}
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Record Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeeForm;
