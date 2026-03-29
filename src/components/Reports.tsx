import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Calendar, Users, CreditCard, TrendingUp, Download, Filter } from 'lucide-react';
import { LocalDatabase } from '../utils/database';

const Reports: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedClass, setSelectedClass] = useState('');

  const students = LocalDatabase.getAllStudents();
  const teachers = LocalDatabase.getAllTeachers();
  const feeRecords = LocalDatabase.getAllFeeRecords();

  // Filter data based on selections
  const filteredStudents = selectedClass ? students.filter(s => s.className === selectedClass) : students;
  const filteredFeeRecords = feeRecords.filter(f => 
    f.year === selectedYear && (selectedClass ? f.className === selectedClass : true)
  );

  const classes = [...new Set(students.map(s => s.className))].sort();
  const years = [...new Set(feeRecords.map(f => f.year))].sort().reverse();

  // Statistics calculations
  const stats = useMemo(() => {
    const totalStudents = filteredStudents.length;
    const activeStudents = filteredStudents.filter(s => s.status === 'Active').length;
    const totalTeachers = teachers.filter(t => t.status === 'Active').length;
    
    const totalFeesCollected = filteredFeeRecords
      .filter(f => f.status === 'Paid')
      .reduce((sum, f) => sum + f.totalFees, 0);
    
    const pendingFees = filteredFeeRecords
      .filter(f => f.status === 'Pending')
      .reduce((sum, f) => sum + f.totalFees, 0);

    const totalSalary = teachers
      .filter(t => t.status === 'Active')
      .reduce((sum, t) => sum + t.monthlySalary, 0);

    return {
      totalStudents,
      activeStudents,
      totalTeachers,
      totalFeesCollected,
      pendingFees,
      totalSalary
    };
  }, [filteredStudents, teachers, filteredFeeRecords]);

  // Class-wise student distribution
  const classDistribution = useMemo(() => {
    const distribution = classes.map(className => ({
      class: className,
      students: filteredStudents.filter(s => s.className === className).length
    }));
    return distribution.filter(d => d.students > 0);
  }, [classes, filteredStudents]);

  // Monthly fee collection data
  const monthlyFeeData = useMemo(() => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    return months.map(month => {
      const monthRecords = filteredFeeRecords.filter(f => f.month === month);
      const collected = monthRecords
        .filter(f => f.status === 'Paid')
        .reduce((sum, f) => sum + f.totalFees, 0);
      const pending = monthRecords
        .filter(f => f.status === 'Pending')
        .reduce((sum, f) => sum + f.totalFees, 0);
      
      return {
        month: month.slice(0, 3),
        collected,
        pending,
        total: collected + pending
      };
    });
  }, [filteredFeeRecords]);

  // Gender distribution
  const genderDistribution = useMemo(() => {
    const male = filteredStudents.filter(s => s.gender === 'Male').length;
    const female = filteredStudents.filter(s => s.gender === 'Female').length;
    const other = filteredStudents.filter(s => s.gender === 'Other').length;
    
    return [
      { name: 'Male', value: male, color: '#3498db' },
      { name: 'Female', value: female, color: '#e74c3c' },
      { name: 'Other', value: other, color: '#f39c12' }
    ].filter(item => item.value > 0);
  }, [filteredStudents]);

  // Payment mode distribution
  const paymentModeData = useMemo(() => {
    const cash = filteredFeeRecords.filter(f => f.paymentMode === 'Cash' && f.status === 'Paid').length;
    const online = filteredFeeRecords.filter(f => f.paymentMode === 'Online' && f.status === 'Paid').length;
    const bank = filteredFeeRecords.filter(f => f.paymentMode === 'Bank' && f.status === 'Paid').length;
    
    return [
      { name: 'Cash', value: cash, color: '#27ae60' },
      { name: 'Online', value: online, color: '#3498db' },
      { name: 'Bank', value: bank, color: '#f39c12' }
    ].filter(item => item.value > 0);
  }, [filteredFeeRecords]);

  const generateReport = () => {
    const reportData = {
      title: 'School Management System Report',
      generated: new Date().toLocaleDateString('en-IN'),
      filters: {
        year: selectedYear,
        class: selectedClass || 'All Classes'
      },
      statistics: stats,
      classDistribution,
      monthlyFeeData,
      genderDistribution,
      paymentModeData
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `School_Report_${selectedYear}_${selectedClass || 'All'}_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Reports & Statistics</h1>
        <p className="page-subtitle">Comprehensive analytics and reporting dashboard</p>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={16} />
            Filters
          </h3>
          <button className="btn btn-primary" onClick={generateReport}>
            <Download size={16} />
            Export Report
          </button>
        </div>
        <div className="card-content">
          <div className="search-filters">
            <select
              className="form-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <select
              className="form-select"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="">All Classes</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <Users size={32} color="#3498db" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#3498db', margin: 0 }}>
              {stats.activeStudents}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Active Students</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <Users size={32} color="#27ae60" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: '600', color: '#27ae60', margin: 0 }}>
              {stats.totalTeachers}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Active Teachers</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <CreditCard size={32} color="#f39c12" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#f39c12', margin: 0 }}>
              ₹{stats.totalFeesCollected.toLocaleString('en-IN')}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Fees Collected</p>
          </div>
        </div>
        <div className="card">
          <div className="card-content" style={{ textAlign: 'center', padding: '1.5rem' }}>
            <TrendingUp size={32} color="#e74c3c" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#e74c3c', margin: 0 }}>
              ₹{stats.pendingFees.toLocaleString('en-IN')}
            </h3>
            <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>Pending Fees</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Class Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Class-wise Student Distribution</h3>
          </div>
          <div className="card-content">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={classDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="class" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#3498db" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gender Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Gender Distribution</h3>
          </div>
          <div className="card-content">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genderDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Fee Collection */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-header">
          <h3 className="card-title">Monthly Fee Collection ({selectedYear})</h3>
        </div>
        <div className="card-content">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={monthlyFeeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, '']} />
              <Legend />
              <Bar dataKey="collected" stackId="a" fill="#27ae60" name="Collected" />
              <Bar dataKey="pending" stackId="a" fill="#e74c3c" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Payment Mode Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Payment Mode Distribution</h3>
          </div>
          <div className="card-content">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentModeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentModeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Table */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Financial Summary</h3>
          </div>
          <div className="card-content">
            <table className="table">
              <tbody>
                <tr>
                  <td><strong>Total Fees Collected</strong></td>
                  <td style={{ textAlign: 'right', color: '#27ae60', fontWeight: '600' }}>
                    ₹{stats.totalFeesCollected.toLocaleString('en-IN')}
                  </td>
                </tr>
                <tr>
                  <td><strong>Pending Fees</strong></td>
                  <td style={{ textAlign: 'right', color: '#e74c3c', fontWeight: '600' }}>
                    ₹{stats.pendingFees.toLocaleString('en-IN')}
                  </td>
                </tr>
                <tr>
                  <td><strong>Total Monthly Salary</strong></td>
                  <td style={{ textAlign: 'right', color: '#f39c12', fontWeight: '600' }}>
                    ₹{stats.totalSalary.toLocaleString('en-IN')}
                  </td>
                </tr>
                <tr style={{ background: '#f8f9fa', fontWeight: '600' }}>
                  <td><strong>Net Monthly Income</strong></td>
                  <td style={{ 
                    textAlign: 'right', 
                    color: stats.totalFeesCollected - stats.totalSalary > 0 ? '#27ae60' : '#e74c3c',
                    fontWeight: '600'
                  }}>
                    ₹{(stats.totalFeesCollected - stats.totalSalary).toLocaleString('en-IN')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
