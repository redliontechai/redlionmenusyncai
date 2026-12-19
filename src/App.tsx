import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MenuSyncProvider } from './context/MenuSyncContext';
import { BackofficeAdminPage } from './pages/BackofficeAdminPage';
import { DisplayPlayerPage } from './pages/DisplayPlayerPage';
import { AgencyPinGate } from './components/AgencyPinGate';
import { IS_ONE_EDITION } from './config/edition';

export const App: React.FC = () => {
  const defaultRoute = IS_ONE_EDITION ? '/player' : '/admin';

  return (
    <MenuSyncProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/admin"
            element={
              <AgencyPinGate>
                <BackofficeAdminPage />
              </AgencyPinGate>
            }
          />
          <Route path="/player" element={<DisplayPlayerPage />} />
          <Route path="/" element={<Navigate to={defaultRoute} replace />} />
          <Route path="*" element={<Navigate to={defaultRoute} replace />} />
        </Routes>
      </BrowserRouter>
    </MenuSyncProvider>
  );
};

export default App;

