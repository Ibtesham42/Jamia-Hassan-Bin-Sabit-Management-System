import React, { useState } from 'react';
import { X } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Teacher } from '../types';

interface TeacherFormProps {
  teacher?: Teacher | null;
  onSubmit: () => void;
  onCancel: () => void;
}

const TeacherForm: React.FC<TeacherFormProps> = ({ teacher, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: teacher?.firstName || '',
    lastName: teacher?.lastName || '',
    phoneNumber: teacher?.phoneNumber || '',
    address: teacher?.address || '',
    monthlySalary: teacher?.monthlySalary || 0,
    joiningDate: teacher?.joiningDate || new Date().toISOString().split('T')[0],
    status: teacher?.status || 'Active' as 'Active' | 'Inactive'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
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

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (formData.phoneNumber && !/^\d{10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.monthlySalary || formData.monthlySalary <= 0) {
      newErrors.monthlySalary = 'Monthly salary must be greater than 0';
    }
    if (!formData.joiningDate) newErrors.joiningDate = 'Joining date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (teacher) {
        // Update existing teacher
        LocalDatabase.updateTeacher(teacher.id, {
          ...formData,
          monthlySalary: Number(formData.monthlySalary)
        });
      } else {
        // Add new teacher
        LocalDatabase.addTeacher({
          ...formData,
          monthlySalary: Number(formData.monthlySalary)
        });
      }
      onSubmit();
    } catch (error) {
      console.error('Error saving teacher:', error);
      alert('Error saving teacher data. Please try again.');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <h2 className="modal-title">
            {teacher ? 'Edit Teacher' : 'Add New Teacher'}
          </h2>
          <button className="btn-icon" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-content">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
                {errors.firstName && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
                {errors.lastName && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.lastName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className={`form-input ${errors.phoneNumber ? 'error' : ''}`}
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  maxLength={10}
                />
                {errors.phoneNumber && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.phoneNumber}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Monthly Salary (₹) *</label>
                <input
                  type="number"
                  name="monthlySalary"
                  className={`form-input ${errors.monthlySalary ? 'error' : ''}`}
                  value={formData.monthlySalary}
                  onChange={handleChange}
                  placeholder="Enter monthly salary"
                  min="0"
                />
                {errors.monthlySalary && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.monthlySalary}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Joining Date *</label>
                <input
                  type="date"
                  name="joiningDate"
                  className={`form-input ${errors.joiningDate ? 'error' : ''}`}
                  value={formData.joiningDate}
                  onChange={handleChange}
                />
                {errors.joiningDate && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.joiningDate}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Address *</label>
                <textarea
                  name="address"
                  className={`form-input ${errors.address ? 'error' : ''}`}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  rows={3}
                />
                {errors.address && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.address}</span>}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {teacher ? 'Update Teacher' : 'Add Teacher'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeacherForm;
