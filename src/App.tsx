import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { AccountsPage } from './pages/AccountsPage';
import { AttendanceLogsPage } from './pages/AttendanceLogsPage';
import { ContractsPage } from './pages/ContractsPage';
import { DashboardPage } from './pages/DashboardPage';
import { EmployeeProfilePage } from './pages/EmployeeProfilePage';
import { EmployeesPage } from './pages/EmployeesPage';
import { LoginPage } from './pages/LoginPage';
import { PayrollHistoryPage } from './pages/PayrollHistoryPage';
import { PayrollPage } from './pages/PayrollPage';
import { PayslipsPage } from './pages/PayslipsPage';
import { RequestsPage } from './pages/RequestsPage';
import { SettingsPage } from './pages/SettingsPage';
import { TimesheetPage } from './pages/TimesheetPage';
import { WorkSchedulePage } from './pages/WorkSchedulePage';
import { authService, readStoredSession } from './services/authService';
import type { AuthSession } from './types/auth';

export function App() {
  const [session, setSession] = useState<AuthSession | null>(() => readStoredSession());

  const handleLogout = async () => {
    await authService.logout();
    setSession(null);
  };

  const renderProtected = (element: React.ReactNode, fullBleed = false) => {
    if (!session) {
      return <Navigate to="/login" replace />;
    }
    return (
      <AppLayout user={session.user} onLogout={handleLogout} fullBleed={fullBleed}>
        {element}
      </AppLayout>
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            session ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLoginSuccess={setSession} />
            )
          }
        />
        <Route path="/dashboard" element={renderProtected(<DashboardPage />)} />
        <Route path="/employees" element={renderProtected(<EmployeesPage />, true)} />
        <Route
          path="/employees/contracts"
          element={renderProtected(<ContractsPage />, true)}
        />
        <Route
          path="/employees/accounts"
          element={renderProtected(<AccountsPage />, true)}
        />
        <Route
          path="/employees/:employeeId"
          element={renderProtected(<EmployeeProfilePage />, true)}
        />
        <Route
          path="/requests"
          element={renderProtected(
            <RequestsPage currentUserName={session?.user.fullName ?? 'User 1'} />,
          )}
        />
        <Route
          path="/attendance"
          element={renderProtected(<WorkSchedulePage />, true)}
        />
        <Route
          path="/attendance/logs"
          element={renderProtected(<AttendanceLogsPage />, true)}
        />
        <Route
          path="/attendance/timesheet"
          element={renderProtected(<TimesheetPage />, true)}
        />
        <Route path="/payroll" element={renderProtected(<PayrollPage />, true)} />
        <Route
          path="/payroll/history"
          element={renderProtected(<PayrollHistoryPage />, true)}
        />
        <Route
          path="/payroll/payslips"
          element={renderProtected(<PayslipsPage />, true)}
        />
        <Route
          path="/settings"
          element={renderProtected(
            session ? <SettingsPage currentUser={session.user} /> : null,
          )}
        />
        <Route
          path="*"
          element={<Navigate to={session ? '/dashboard' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
