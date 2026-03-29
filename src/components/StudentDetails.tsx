import React from 'react';
import { X, User, Phone, MapPin, Calendar, CreditCard } from 'lucide-react';
import { Student } from '../types';
import { LocalDatabase } from '../utils/database';

interface StudentDetailsProps {
  student: Student;
  onClose: () => void;
}

const StudentDetails: React.FC<StudentDetailsProps> = ({ student, onClose }) => {
  const feeRecords = LocalDatabase.getFeeRecordsByStudent(student.id);
  
  const totalPaid = feeRecords
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.totalFees, 0);
  
  const pendingPayments = feeRecords.filter(f => f.status === 'Pending').length;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '700px' }}>
        <div className="modal-header">
          <h2 className="modal-title">Student Details</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          {/* Student Header */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem', 
            padding: '1rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            marginBottom: '1.5rem'
          }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              background: '#3498db', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: '600'
            }}>
              {student.firstName.charAt(0)}{student.lastName.charAt(0)}
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '600' }}>
                {student.firstName} {student.lastName}
              </h3>
              <p style={{ margin: 0, color: '#7f8c8d' }}>Roll No: {student.rollNumber}</p>
              <p style={{ margin: 0, color: '#7f8c8d' }}>{student.className} • {student.sessionYear}</p>
            </div>
          </div>

          {/* Personal Information */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={16} />
                Personal Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Father's Name:</strong>
                  <p>{student.fatherName}</p>
                </div>
                <div>
                  <strong>Mother's Name:</strong>
                  <p>{student.motherName}</p>
                </div>
                <div>
                  <strong>Date of Birth:</strong>
                  <p>{new Date(student.dateOfBirth).toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                  <strong>Gender:</strong>
                  <p>{student.gender}</p>
                </div>
                <div>
                  <strong>Aadhar Number:</strong>
                  <p>{student.aadharNumber}</p>
                </div>
                <div>
                  <strong>Status:</strong>
                  <p>
                    <span className={`status-${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} />
                Contact Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Phone Number:</strong>
                  <p>{student.phoneNumber}</p>
                </div>
                {student.additionalPhoneNumber && (
                  <div>
                    <strong>Additional Phone:</strong>
                    <p>{student.additionalPhoneNumber}</p>
                  </div>
                )}
                <div style={{ gridColumn: '1 / -1' }}>
                  <strong>Address:</strong>
                  <p>{student.address}</p>
                </div>
                <div>
                  <strong>Pincode:</strong>
                  <p>{student.pincode}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} />
                Academic Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Class:</strong>
                  <p>{student.className}</p>
                </div>
                <div>
                  <strong>Session Year:</strong>
                  <p>{student.sessionYear}</p>
                </div>
                <div>
                  <strong>Admission Date:</strong>
                  <p>{new Date(student.admissionDate).toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                  <strong>Roll Number:</strong>
                  <p>{student.rollNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fee Information */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CreditCard size={16} />
                Fee Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Monthly Fees:</strong>
                  <p>₹{student.fees.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <strong>Hostel Fees:</strong>
                  <p>₹{student.hostelFees.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <strong>Total Monthly Fees:</strong>
                  <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#3498db' }}>
                    ₹{student.totalFees.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <strong>Total Paid:</strong>
                  <p style={{ color: '#27ae60', fontWeight: '500' }}>
                    ₹{totalPaid.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <strong>Payment Records:</strong>
                  <p>{feeRecords.length} records</p>
                </div>
                <div>
                  <strong>Pending Payments:</strong>
                  <p style={{ color: pendingPayments > 0 ? '#e74c3c' : '#27ae60' }}>
                    {pendingPayments} months
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
