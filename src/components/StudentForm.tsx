import React, { useState } from 'react';
import { X } from 'lucide-react';
import { LocalDatabase } from '../utils/database';
import { Student } from '../types';

interface StudentFormProps {
  student?: Student | null;
  onSubmit: () => void;
  onCancel: () => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ student, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: student?.firstName || '',
    lastName: student?.lastName || '',
    fatherName: student?.fatherName || '',
    motherName: student?.motherName || '',
    dateOfBirth: student?.dateOfBirth || '',
    aadharNumber: student?.aadharNumber || '',
    gender: student?.gender || 'Male' as 'Male' | 'Female' | 'Other',
    phoneNumber: student?.phoneNumber || '',
    additionalPhoneNumber: student?.additionalPhoneNumber || '',
    address: student?.address || '',
    pincode: student?.pincode || '',
    className: student?.className || '',
    sessionYear: student?.sessionYear || new Date().getFullYear().toString(),
    fees: student?.fees || 0,
    hostelFees: student?.hostelFees || 0,
    admissionDate: student?.admissionDate || new Date().toISOString().split('T')[0],
    status: student?.status || 'Active' as 'Active' | 'Inactive'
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
    if (!formData.fatherName.trim()) newErrors.fatherName = "Father's name is required";
    if (!formData.motherName.trim()) newErrors.motherName = "Mother's name is required";
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.aadharNumber.trim()) newErrors.aadharNumber = 'Aadhar number is required';
    if (formData.aadharNumber && !/^\d{12}$/.test(formData.aadharNumber.replace(/\s/g, ''))) {
      newErrors.aadharNumber = 'Aadhar number must be 12 digits';
    }
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (formData.phoneNumber && !/^\d{10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    if (formData.pincode && !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }
    if (!formData.className.trim()) newErrors.className = 'Class is required';
    if (!formData.sessionYear.trim()) newErrors.sessionYear = 'Session year is required';
    if (!formData.admissionDate) newErrors.admissionDate = 'Admission date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (student) {
        // Update existing student
        LocalDatabase.updateStudent(student.id, {
          ...formData,
          fees: Number(formData.fees),
          hostelFees: Number(formData.hostelFees)
        });
      } else {
        // Add new student
        LocalDatabase.addStudent({
          ...formData,
          fees: Number(formData.fees),
          hostelFees: Number(formData.hostelFees)
        });
      }
      onSubmit();
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Error saving student data. Please try again.');
    }
  };

  const currentYear = new Date().getFullYear();
  const sessionYears = [];
  for (let i = currentYear - 2; i <= currentYear + 2; i++) {
    sessionYears.push(i.toString());
  }

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '800px' }}>
        <div className="modal-header">
          <h2 className="modal-title">
            {student ? 'Edit Student' : 'Add New Student'}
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
                <label className="form-label">Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  className={`form-input ${errors.fatherName ? 'error' : ''}`}
                  value={formData.fatherName}
                  onChange={handleChange}
                  placeholder="Enter father's name"
                />
                {errors.fatherName && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.fatherName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Mother's Name *</label>
                <input
                  type="text"
                  name="motherName"
                  className={`form-input ${errors.motherName ? 'error' : ''}`}
                  value={formData.motherName}
                  onChange={handleChange}
                  placeholder="Enter mother's name"
                />
                {errors.motherName && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.motherName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
                {errors.dateOfBirth && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.dateOfBirth}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Aadhar Number *</label>
                <input
                  type="text"
                  name="aadharNumber"
                  className={`form-input ${errors.aadharNumber ? 'error' : ''}`}
                  value={formData.aadharNumber}
                  onChange={handleChange}
                  placeholder="Enter 12-digit Aadhar number"
                  maxLength={14}
                />
                {errors.aadharNumber && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.aadharNumber}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Gender *</label>
                <select
                  name="gender"
                  className="form-select"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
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
                <label className="form-label">Additional Phone Number</label>
                <input
                  type="tel"
                  name="additionalPhoneNumber"
                  className="form-input"
                  value={formData.additionalPhoneNumber}
                  onChange={handleChange}
                  placeholder="Enter additional phone number (optional)"
                  maxLength={10}
                />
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

              <div className="form-group">
                <label className="form-label">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  className={`form-input ${errors.pincode ? 'error' : ''}`}
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter 6-digit pincode"
                  maxLength={6}
                />
                {errors.pincode && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.pincode}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Class *</label>
                <input
                  type="text"
                  name="className"
                  className={`form-input ${errors.className ? 'error' : ''}`}
                  value={formData.className}
                  onChange={handleChange}
                  placeholder="e.g., 10th, 12th Science"
                />
                {errors.className && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.className}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Session Year *</label>
                <select
                  name="sessionYear"
                  className={`form-select ${errors.sessionYear ? 'error' : ''}`}
                  value={formData.sessionYear}
                  onChange={handleChange}
                >
                  {sessionYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {errors.sessionYear && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.sessionYear}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Monthly Fees (₹)</label>
                <input
                  type="number"
                  name="fees"
                  className="form-input"
                  value={formData.fees}
                  onChange={handleChange}
                  placeholder="Enter monthly fees"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Hostel Fees (₹)</label>
                <input
                  type="number"
                  name="hostelFees"
                  className="form-input"
                  value={formData.hostelFees}
                  onChange={handleChange}
                  placeholder="Enter hostel fees"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Admission Date *</label>
                <input
                  type="date"
                  name="admissionDate"
                  className={`form-input ${errors.admissionDate ? 'error' : ''}`}
                  value={formData.admissionDate}
                  onChange={handleChange}
                />
                {errors.admissionDate && <span style={{ color: '#e74c3c', fontSize: '0.8rem' }}>{errors.admissionDate}</span>}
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
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {student ? 'Update Student' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
