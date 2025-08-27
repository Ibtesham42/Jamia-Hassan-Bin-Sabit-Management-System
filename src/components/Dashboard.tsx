import React from 'react';
import { Users, GraduationCap, CreditCard, TrendingUp } from 'lucide-react';
import { LocalDatabase } from '../utils/database';

interface DashboardProps {
  onNavigate: (page: 'students' | 'teachers' | 'fees' | 'reports') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const students = LocalDatabase.getAllStudents();
  const teachers = LocalDatabase.getAllTeachers();
  const feeRecords = LocalDatabase.getAllFeeRecords();

  const activeStudents = students.filter(s => s.status === 'Active').length;
  const activeTeachers = teachers.filter(t => t.status === 'Active').length;
  const paidFees = feeRecords.filter(f => f.status === 'Paid').length;
  const pendingFees = feeRecords.filter(f => f.status === 'Pending').length;

  const totalFeesCollected = feeRecords
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.totalFees, 0);

  const stats = [
    {
      title: 'Active Students',
      value: activeStudents,
      icon: GraduationCap,
      color: '#3498db'
    },
    {
      title: 'Active Teachers',
      value: activeTeachers,
      icon: Users,
      color: '#27ae60'
    },
    {
      title: 'Fees Collected',
      value: `₹${totalFeesCollected.toLocaleString('en-IN')}`,
      icon: CreditCard,
      color: '#f39c12'
    },
    {
      title: 'Pending Payments',
      value: pendingFees,
      icon: TrendingUp,
      color: '#e74c3c'
    }
  ];

  const recentFees = feeRecords
    .sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime())
    .slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to Jamia Hassan Bin Sabit School Management System</p>
      </div>

      <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="card-content" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontSize: '2rem', fontWeight: '600', color: stat.color, margin: 0 }}>
                      {stat.value}
                    </h3>
                    <p style={{ color: '#7f8c8d', marginTop: '0.5rem' }}>{stat.title}</p>
                  </div>
                  <Icon size={48} color={stat.color} style={{ opacity: 0.8 }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Fee Payments</h3>
          </div>
          <div className="card-content">
            {recentFees.length > 0 ? (
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentFees.map((fee) => (
                      <tr key={fee.id}>
                        <td>{fee.studentName}</td>
                        <td>₹{fee.totalFees.toLocaleString('en-IN')}</td>
                        <td>{new Date(fee.paymentDate).toLocaleDateString('en-IN')}</td>
                        <td>
                          <span className={`status-${fee.status.toLowerCase()}`}>
                            {fee.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '2rem' }}>
                No fee records available
              </p>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="card-content">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => onNavigate('students')}
              >
                <GraduationCap size={16} />
                Add New Student
              </button>
              <button
                className="btn btn-success"
                onClick={() => onNavigate('teachers')}
              >
                <Users size={16} />
                Add New Teacher
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => onNavigate('fees')}
              >
                <CreditCard size={16} />
                Record Fee Payment
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => onNavigate('reports')}
              >
                <TrendingUp size={16} />
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <h3 className="card-title">System Information</h3>
        </div>
        <div className="card-content">
          <div className="form-grid">
            <div>
              <strong>School Name:</strong>
              <p>Jamia Hassan Bin Sabit (RZ.)</p>
            </div>
            <div>
              <strong>Address:</strong>
              <p>Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar</p>
            </div>
            <div>
              <strong>Total Students:</strong>
              <p>{students.length}</p>
            </div>
            <div>
              <strong>Total Teachers:</strong>
              <p>{teachers.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
