import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CategoryDetail from './pages/CategoryDetail';
import { PlanProvider } from './context/PlanContext';

const App: React.FC = () => {
  return (
    <PlanProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/plan/:categoryId" element={<CategoryDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </PlanProvider>
  );
};

export default App;