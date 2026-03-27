import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Settings, 
  LogOut,
  Bell
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Billing from './components/Billing';
import LandingPage from './components/LandingPage';
import './App.css';

type View = 'dashboard' | 'inventory' | 'billing' | 'settings';
type AppState = 'landing' | 'app';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'inventory': return <Inventory />;
      case 'billing': return <Billing />;
      default: return <Dashboard />;
    }
  };

  if (appState === 'landing') {
    return <LandingPage onGetStarted={() => setAppState('app')} />;
  }

  return (
    <div className="app-container animate-fade-in">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo" onClick={() => setAppState('landing')} style={{cursor: 'pointer'}}>
            <Package size={24} className="accent-icon" />
            <span>SwissLog ERP</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`nav-item ${currentView === 'inventory' ? 'active' : ''}`}
            onClick={() => setCurrentView('inventory')}
          >
            <Package size={20} />
            <span>Inventory</span>
          </button>
          <button 
            className={`nav-item ${currentView === 'billing' ? 'active' : ''}`}
            onClick={() => setCurrentView('billing')}
          >
            <FileText size={20} />
            <span>Swiss Billing</span>
          </button>
          <button 
            className={`nav-item ${currentView === 'settings' ? 'active' : ''}`}
            onClick={() => setCurrentView('settings')}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="account-card">
            <div className="avatar">JD</div>
            <div className="account-info">
              <span className="name">John Doe</span>
              <span className="role">Warehouse Mgr</span>
            </div>
            <LogOut size={16} className="logout-icon" onClick={() => setAppState('landing')} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="content-header">
          <div className="header-left">
            <h1>{currentView.charAt(0).toUpperCase() + currentView.slice(1)}</h1>
          </div>
          <div className="header-right">
            <button className="icon-button"><Bell size={20} /></button>
            <div className="divider"></div>
            <button className="primary-button">Create New Order</button>
          </div>
        </header>
        <div className="view-container">
          {renderView()}
        </div>
      </main>

      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
