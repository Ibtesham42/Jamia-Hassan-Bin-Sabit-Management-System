import React, { useState } from 'react';
import { Upload, Download, FileSpreadsheet, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import * as XLSX from 'xlsx';
import { LocalDatabase } from '../utils/database';
import { Student, Teacher, FeeRecord } from '../types';

const ImportExport: React.FC = () => {
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{ success: boolean; message: string; details?: any } | null>(null);

  const exportStudents = () => {
    const students = LocalDatabase.getAllStudents();
    const exportData = students.map(student => ({
      'Roll Number': student.rollNumber,
      'First Name': student.firstName,
      'Last Name': student.lastName,
      'Father Name': student.fatherName,
      'Mother Name': student.motherName,
      'Date of Birth': student.dateOfBirth,
      'Aadhar Number': student.aadharNumber,
      'Gender': student.gender,
      'Phone Number': student.phoneNumber,
      'Additional Phone': student.additionalPhoneNumber || '',
      'Address': student.address,
      'Pincode': student.pincode,
      'Class': student.className,
      'Session Year': student.sessionYear,
      'Monthly Fees': student.fees,
      'Hostel Fees': student.hostelFees,
      'Total Fees': student.totalFees,
      'Admission Date': student.admissionDate,
      'Status': student.status
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, `Students_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportTeachers = () => {
    const teachers = LocalDatabase.getAllTeachers();
    const exportData = teachers.map(teacher => ({
      'First Name': teacher.firstName,
      'Last Name': teacher.lastName,
      'Phone Number': teacher.phoneNumber,
      'Address': teacher.address,
      'Monthly Salary': teacher.monthlySalary,
      'Joining Date': teacher.joiningDate,
      'Status': teacher.status
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(wb, ws, 'Teachers');
    XLSX.writeFile(wb, `Teachers_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportFeeRecords = () => {
    const feeRecords = LocalDatabase.getAllFeeRecords();
    const exportData = feeRecords.map(record => ({
      'Student Name': record.studentName,
      'Roll Number': record.rollNumber,
      'Class': record.className,
      'Month': record.month,
      'Year': record.year,
      'Monthly Fees': record.monthlyFees,
      'Hostel Fees': record.hostelFees,
      'Total Fees': record.totalFees,
      'Payment Mode': record.paymentMode,
      'Transaction ID': record.transactionId || '',
      'Bank Details': record.bankDetails || '',
      'Payment Date': record.paymentDate,
      'Status': record.status
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);
    XLSX.utils.book_append_sheet(wb, ws, 'Fee Records');
    XLSX.writeFile(wb, `FeeRecords_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const exportAllData = () => {
    const students = LocalDatabase.getAllStudents();
    const teachers = LocalDatabase.getAllTeachers();
    const feeRecords = LocalDatabase.getAllFeeRecords();

    const studentsData = students.map(student => ({
      'Roll Number': student.rollNumber,
      'First Name': student.firstName,
      'Last Name': student.lastName,
      'Father Name': student.fatherName,
      'Mother Name': student.motherName,
      'Date of Birth': student.dateOfBirth,
      'Aadhar Number': student.aadharNumber,
      'Gender': student.gender,
      'Phone Number': student.phoneNumber,
      'Additional Phone': student.additionalPhoneNumber || '',
      'Address': student.address,
      'Pincode': student.pincode,
      'Class': student.className,
      'Session Year': student.sessionYear,
      'Monthly Fees': student.fees,
      'Hostel Fees': student.hostelFees,
      'Total Fees': student.totalFees,
      'Admission Date': student.admissionDate,
      'Status': student.status
    }));

    const teachersData = teachers.map(teacher => ({
      'First Name': teacher.firstName,
      'Last Name': teacher.lastName,
      'Phone Number': teacher.phoneNumber,
      'Address': teacher.address,
      'Monthly Salary': teacher.monthlySalary,
      'Joining Date': teacher.joiningDate,
      'Status': teacher.status
    }));

    const feeRecordsData = feeRecords.map(record => ({
      'Student Name': record.studentName,
      'Roll Number': record.rollNumber,
      'Class': record.className,
      'Month': record.month,
      'Year': record.year,
      'Monthly Fees': record.monthlyFees,
      'Hostel Fees': record.hostelFees,
      'Total Fees': record.totalFees,
      'Payment Mode': record.paymentMode,
      'Transaction ID': record.transactionId || '',
      'Bank Details': record.bankDetails || '',
      'Payment Date': record.paymentDate,
      'Status': record.status
    }));

    const wb = XLSX.utils.book_new();
    
    const studentsWs = XLSX.utils.json_to_sheet(studentsData);
    const teachersWs = XLSX.utils.json_to_sheet(teachersData);
    const feeRecordsWs = XLSX.utils.json_to_sheet(feeRecordsData);
    
    XLSX.utils.book_append_sheet(wb, studentsWs, 'Students');
    XLSX.utils.book_append_sheet(wb, teachersWs, 'Teachers');
    XLSX.utils.book_append_sheet(wb, feeRecordsWs, 'Fee Records');
    
    XLSX.writeFile(wb, `SchoolData_Complete_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>, type: 'students' | 'teachers' | 'feeRecords') => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setImportResult(null);

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      let importedCount = 0;
      let errorCount = 0;
      const errors: string[] = [];

      if (type === 'students') {
        for (const row of jsonData as any[]) {
          try {
            LocalDatabase.addStudent({
              firstName: row['First Name'] || '',
              lastName: row['Last Name'] || '',
              fatherName: row['Father Name'] || '',
              motherName: row['Mother Name'] || '',
              dateOfBirth: row['Date of Birth'] || '',
              aadharNumber: row['Aadhar Number'] || '',
              gender: row['Gender'] || 'Male',
              phoneNumber: row['Phone Number'] || '',
              additionalPhoneNumber: row['Additional Phone'] || '',
              address: row['Address'] || '',
              pincode: row['Pincode'] || '',
              className: row['Class'] || '',
              sessionYear: row['Session Year'] || new Date().getFullYear().toString(),
              fees: Number(row['Monthly Fees']) || 0,
              hostelFees: Number(row['Hostel Fees']) || 0,
              admissionDate: row['Admission Date'] || new Date().toISOString().split('T')[0],
              status: row['Status'] || 'Active'
            });
            importedCount++;
          } catch (error) {
            errorCount++;
            errors.push(`Row ${importedCount + errorCount}: ${error}`);
          }
        }
      } else if (type === 'teachers') {
        for (const row of jsonData as any[]) {
          try {
            LocalDatabase.addTeacher({
              firstName: row['First Name'] || '',
              lastName: row['Last Name'] || '',
              phoneNumber: row['Phone Number'] || '',
              address: row['Address'] || '',
              monthlySalary: Number(row['Monthly Salary']) || 0,
              joiningDate: row['Joining Date'] || new Date().toISOString().split('T')[0],
              status: row['Status'] || 'Active'
            });
            importedCount++;
          } catch (error) {
            errorCount++;
            errors.push(`Row ${importedCount + errorCount}: ${error}`);
          }
        }
      }

      setImportResult({
        success: errorCount === 0,
        message: `Import completed: ${importedCount} records imported successfully${errorCount > 0 ? `, ${errorCount} errors` : ''}`,
        details: { imported: importedCount, errors: errorCount, errorMessages: errors }
      });

    } catch (error) {
      setImportResult({
        success: false,
        message: `Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    } finally {
      setImporting(false);
      event.target.value = '';
    }
  };

  const currentData = {
    students: LocalDatabase.getAllStudents().length,
    teachers: LocalDatabase.getAllTeachers().length,
    feeRecords: LocalDatabase.getAllFeeRecords().length
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Import / Export</h1>
        <p className="page-subtitle">Import and export data in Excel and CSV formats</p>
      </div>

      {/* Current Data Overview */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <h3 className="card-title">Current Data Overview</h3>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div className="card">
              <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#3498db', margin: 0 }}>
                  {currentData.students}
                </h3>
                <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Students</p>
              </div>
            </div>
            <div className="card">
              <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#27ae60', margin: 0 }}>
                  {currentData.teachers}
                </h3>
                <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Teachers</p>
              </div>
            </div>
            <div className="card">
              <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#f39c12', margin: 0 }}>
                  {currentData.feeRecords}
                </h3>
                <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Fee Records</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Export Section */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Download size={20} />
              Export Data
            </h3>
          </div>
          <div className="card-content">
            <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
              Export your data to Excel (.xlsx) format for backup or external use.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                className="btn btn-primary"
                onClick={exportStudents}
                disabled={currentData.students === 0}
              >
                <FileSpreadsheet size={16} />
                Export Students ({currentData.students})
              </button>
              
              <button 
                className="btn btn-success"
                onClick={exportTeachers}
                disabled={currentData.teachers === 0}
              >
                <FileSpreadsheet size={16} />
                Export Teachers ({currentData.teachers})
              </button>
              
              <button 
                className="btn btn-secondary"
                onClick={exportFeeRecords}
                disabled={currentData.feeRecords === 0}
              >
                <FileSpreadsheet size={16} />
                Export Fee Records ({currentData.feeRecords})
              </button>
              
              <button 
                className="btn"
                style={{ background: '#9b59b6', color: 'white' }}
                onClick={exportAllData}
                disabled={currentData.students === 0 && currentData.teachers === 0 && currentData.feeRecords === 0}
              >
                <FileSpreadsheet size={16} />
                Export All Data
              </button>
            </div>
          </div>
        </div>

        {/* Import Section */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Upload size={20} />
              Import Data
            </h3>
          </div>
          <div className="card-content">
            <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
              Import data from Excel (.xlsx) or CSV files. Make sure your file has the correct column headers.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="btn btn-primary" style={{ cursor: 'pointer', width: '100%', textAlign: 'center' }}>
                  <Upload size={16} />
                  Import Students
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => handleFileImport(e, 'students')}
                    style={{ display: 'none' }}
                    disabled={importing}
                  />
                </label>
              </div>
              
              <div>
                <label className="btn btn-success" style={{ cursor: 'pointer', width: '100%', textAlign: 'center' }}>
                  <Upload size={16} />
                  Import Teachers
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => handleFileImport(e, 'teachers')}
                    style={{ display: 'none' }}
                    disabled={importing}
                  />
                </label>
              </div>
              
              {importing && (
                <div style={{ textAlign: 'center', color: '#3498db' }}>
                  <p>Importing data, please wait...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Import Result */}
      {importResult && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <div className="card-header">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {importResult.success ? (
                <CheckCircle size={20} color="#27ae60" />
              ) : (
                <AlertCircle size={20} color="#e74c3c" />
              )}
              Import Result
            </h3>
          </div>
          <div className="card-content">
            <p style={{ 
              color: importResult.success ? '#27ae60' : '#e74c3c',
              fontWeight: '500',
              marginBottom: '1rem'
            }}>
              {importResult.message}
            </p>
            
            {importResult.details && importResult.details.errorMessages.length > 0 && (
              <div>
                <h4>Error Details:</h4>
                <ul style={{ color: '#e74c3c', fontSize: '0.9rem' }}>
                  {importResult.details.errorMessages.slice(0, 10).map((error: string, index: number) => (
                    <li key={index}>{error}</li>
                  ))}
                  {importResult.details.errorMessages.length > 10 && (
                    <li>... and {importResult.details.errorMessages.length - 10} more errors</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Import Guidelines */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h3 className="card-title">Import Guidelines</h3>
        </div>
        <div className="card-content">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <h4>Student Import Format:</h4>
              <ul style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                <li>First Name, Last Name (required)</li>
                <li>Father Name, Mother Name (required)</li>
                <li>Date of Birth (YYYY-MM-DD format)</li>
                <li>Aadhar Number, Gender, Phone Number</li>
                <li>Address, Pincode, Class</li>
                <li>Session Year, Monthly Fees, Hostel Fees</li>
                <li>Admission Date, Status</li>
              </ul>
            </div>
            <div>
              <h4>Teacher Import Format:</h4>
              <ul style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                <li>First Name, Last Name (required)</li>
                <li>Phone Number (required)</li>
                <li>Address (required)</li>
                <li>Monthly Salary (required)</li>
                <li>Joining Date (YYYY-MM-DD format)</li>
                <li>Status (Active/Inactive)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportExport;
