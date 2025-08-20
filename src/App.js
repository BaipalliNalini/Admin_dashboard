import React, { useContext } from 'react';
import { CssBaseline, Box } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ThemeContext } from './theme/ThemeContext';
import Topbar from './component/Topbar';
import Slidebar from './component/Slidebar';
import DashboardPage from './pages/Dashboard'
import UsersTable from './tables/UsersTable';
import SalesChart from './charts/SaleChart';
import RevenueChart from './charts/RevenueChart';
const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box display="flex" height="100vh" overflow="hidden">
          <Slidebar />

          {/* Main content */}
          <Box component="main" flexGrow={1} overflow="auto">
            <Topbar />
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/users" element={<UsersTable/>} />
              <Route path="/sales" element={<SalesChart/>} />
              <Route path="/revenue" element={<RevenueChart/>} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
};

export default App;
