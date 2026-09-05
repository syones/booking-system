import { useState } from 'react';
import AdminView from './AdminView';
import BusinessDashboard from './BusinessDashboard';

function AdminPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [activeTab, setActiveTab] = useState('appointments');

  return (
    <div className="App">
      <div className="admin-tabs">
        <button
          className={activeTab === 'appointments' ? 'active' : ''}
          onClick={() => setActiveTab('appointments')}
        >
          Appointments
        </button>
        <button
          className={activeTab === 'business' ? 'active' : ''}
          onClick={() => setActiveTab('business')}
        >
          My Business
        </button>
      </div>

      {activeTab === 'appointments' ? (
        <AdminView refreshTrigger={refreshTrigger} />
      ) : (
        <BusinessDashboard />
      )}
    </div>
  );
}

export default AdminPage;