import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './index.css';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { theme } from './theme';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'entry':
        return (
          <div className="py-8 px-4">
            <TransactionForm />
          </div>
        );
      case 'goals':
        return (
          <div className="py-8 px-4">
            <h2 className="text-2xl font-bold mb-6 text-white text-center">기록 내역 및 관리</h2>
            <TransactionList />
          </div>
        );
      case 'settings':
        return (
          <div className="py-8 px-4 text-center">
            <h2 className="text-2xl font-bold mb-4">설정</h2>
            <p className="text-gray-400">사용자 환경 설정 및 카테고리 관리 기능이 곧 업데이트됩니다.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Notifications />
      <Layout activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </Layout>
    </MantineProvider>
  );
}
