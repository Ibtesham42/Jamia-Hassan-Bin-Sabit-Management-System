import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  CreditCard,
  FileText,
  Upload,
  Download,
  BarChart3,
  Settings,
  Home,
  TrendingUp,
  CreditCard as IdCard
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import StudentManagement from './components/StudentManagement';
import TeacherManagement from './components/TeacherManagement';
import FeeManagement from './components/FeeManagement';
import Reports from './components/Reports';
import ImportExport from './components/ImportExport';
import StudentPromotion from './components/StudentPromotion';
import IdCardGenerator from './components/IdCardGenerator';

type Page = 'dashboard' | 'students' | 'teachers' | 'fees' | 'reports' | 'import-export' | 'promotion' | 'id-cards';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'students', label: 'Student Management', icon: GraduationCap },
    { id: 'teachers', label: 'Teacher Management', icon: Users },
    { id: 'fees', label: 'Fee Management', icon: CreditCard },
    { id: 'promotion', label: 'Student Promotion', icon: TrendingUp },
    { id: 'id-cards', label: 'ID Card Generator', icon: IdCard },
    { id: 'reports', label: 'Reports & Statistics', icon: BarChart3 },
    { id: 'import-export', label: 'Import / Export', icon: Upload },
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'students':
        return <StudentManagement />;
      case 'teachers':
        return <TeacherManagement />;
      case 'fees':
        return <FeeManagement />;
      case 'promotion':
        return <StudentPromotion />;
      case 'id-cards':
        return <IdCardGenerator />;
      case 'reports':
        return <Reports />;
      case 'import-export':
        return <ImportExport />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="logo-placeholder">
              <img
                src="/logo-placeholder.svg"
                alt="School Logo"
                style={{ width: '50px', height: '50px' }}
              />
            </div>
            <div className="school-info">
              <h1>Jamia Hassan Bin Sabit (RZ.)</h1>
              <p>Wadi-e-Aman Eidgah Mohalla, Ekhatha, Madhubani Bihar</p>
            </div>
          </div>
          <div className="school-info">
            <p>School Management System</p>
            <p>Version 1.0.0</p>
          </div>
        </div>
      </header>

      <div className="main-content">
        <nav className="sidebar">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => setCurrentPage(item.id as Page)}
              >
                <Icon />
                {item.label}
              </button>
            );
          })}
        </nav>

        <main className="content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
