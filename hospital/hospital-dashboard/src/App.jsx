import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout.jsx';
import Toast from './components/ui/Toast.jsx';
import { staticData } from './data/data.js';
import Documents from './pages/documents/Documents.jsx';
import Employees from './pages/employees/Employees.jsx';
import Overview from './pages/overview/Overview.jsx';
import Patients from './pages/patients/Patients.jsx';
import Profile from './pages/profile/Profile.jsx';
import Sessions from './pages/sessions/Sessions.jsx';
import Settings from './pages/settings/Settings.jsx';
import Subscription from './pages/subscription/Subscription.jsx';

function App() {
  const theme = useSelector((state) => state.ui.theme);
  const dir = useSelector((state) => state.lang.dir);
  const language = useSelector((state) => state.lang.current);
  const data = staticData[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [theme, dir, language]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        <Route element={<AppLayout data={data.layout} />}>
          <Route path="overview" element={<Overview staticData={data.pages.overview} />} />
          <Route path="employees" element={<Employees staticData={data.pages.employees} />} />
          <Route path="patients" element={<Patients staticData={data.pages.patients} />} />
          <Route path="sessions" element={<Sessions staticData={data.pages.sessions} />} />
          <Route path="documents" element={<Documents staticData={data.pages.documents} />} />
          <Route path="subscription" element={<Subscription staticData={data.pages.subscription} />} />
          <Route path="profile" element={<Profile staticData={data.pages.profile} />} />
          <Route path="settings" element={<Settings staticData={data.pages.settings} />} />
        </Route>
        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Routes>
      <Toast />
    </>
  );
}

export default App;
