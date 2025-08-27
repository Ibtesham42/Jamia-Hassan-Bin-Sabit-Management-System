import React from 'react';
import { X, User, Phone, MapPin, Calendar, CreditCard } from 'lucide-react';
import { Teacher } from '../types';

interface TeacherDetailsProps {
  teacher: Teacher;
  onClose: () => void;
}

const TeacherDetails: React.FC<TeacherDetailsProps> = ({ teacher, onClose }) => {
  const yearsOfService = Math.floor(
    (new Date().getTime() - new Date(teacher.joiningDate).getTime()) / (1000 * 60 * 60 * 24 * 365)
  );

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2 className="modal-title">Teacher Details</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-content">
          {/* Teacher Header */}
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
              background: '#27ae60', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: '600'
            }}>
              {teacher.firstName.charAt(0)}{teacher.lastName.charAt(0)}
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '600' }}>
                {teacher.firstName} {teacher.lastName}
              </h3>
              <p style={{ margin: 0, color: '#7f8c8d' }}>
                <span className={`status-${teacher.status.toLowerCase()}`}>
                  {teacher.status}
                </span>
              </p>
              <p style={{ margin: 0, color: '#7f8c8d' }}>
                {yearsOfService > 0 ? `${yearsOfService} years of service` : 'Recently joined'}
              </p>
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
                  <strong>First Name:</strong>
                  <p>{teacher.firstName}</p>
                </div>
                <div>
                  <strong>Last Name:</strong>
                  <p>{teacher.lastName}</p>
                </div>
                <div>
                  <strong>Status:</strong>
                  <p>
                    <span className={`status-${teacher.status.toLowerCase()}`}>
                      {teacher.status}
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
                  <p>{teacher.phoneNumber}</p>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <strong>Address:</strong>
                  <p>{teacher.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Employment Information */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} />
                Employment Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Joining Date:</strong>
                  <p>{new Date(teacher.joiningDate).toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                  <strong>Years of Service:</strong>
                  <p>{yearsOfService > 0 ? `${yearsOfService} years` : 'Less than 1 year'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Salary Information */}
          <div className="card">
            <div className="card-header">
              <h4 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CreditCard size={16} />
                Salary Information
              </h4>
            </div>
            <div className="card-content">
              <div className="form-grid">
                <div>
                  <strong>Monthly Salary:</strong>
                  <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#27ae60' }}>
                    ₹{teacher.monthlySalary.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <strong>Annual Salary:</strong>
                  <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#3498db' }}>
                    ₹{(teacher.monthlySalary * 12).toLocaleString('en-IN')}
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

export default TeacherDetails;
