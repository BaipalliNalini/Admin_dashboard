import React from 'react';
import { Box, Grid, Container, Typography } from '@mui/material';
import StatCard from '../component/StatCard';
import SalesChart from '../charts/SaleChart';
import RevenueChart from '../charts/RevenueChart';
import UsersTable from '../tables/UsersTable';
import { rows } from '../data/dashboardData';

const DashboardPage = () => {
  const aggregateByMonth = (rows) => {
    const dataMap = {};

    rows.forEach(({ month, sales, amount }) => {
      if (!dataMap[month]) {
        dataMap[month] = { month, sales: 0, revenue: 0 };
      }
      dataMap[month].sales += sales;
      dataMap[month].revenue += amount;
    });

    const sortedMonths = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    return sortedMonths
      .filter(month => dataMap[month])
      .map(month => dataMap[month]);
  };

  const aggregatedChartData = aggregateByMonth(rows);
  const salesData = aggregatedChartData.map(({ month, sales }) => ({ month, sales }));
  const revenueData = aggregatedChartData.map(({ month, revenue }) => ({ month, revenue }));

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const formattedRevenue = totalRevenue.toLocaleString();

  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const formattedSales = totalSales.toLocaleString();

  const totalUsers = rows.length;

  return (
    <Box sx={{ bgcolor: 'background.default', py: 2 }}>
      <Container maxWidth="xl">
        <Typography variant="h6" sx={{ mb: 2 }}>
          Overview of users, sales, and monthly revenue
        </Typography>

        {/* Top Grid with Table + Charts */}
        <Grid container spacing={2}>
          {/* Table */}
          {/* Bottom Stat Cards */}
        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={4}>
            <StatCard title="Total Users" value={totalUsers} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatCard title="Total Sales" value={formattedSales} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatCard title="Total Income" value={`₹${formattedRevenue}`} />
          </Grid>
        </Grid>
          {/* Sales Chart */}
          <Grid item xs={12} sm={6} md={3}>
            <Box
              sx={{
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 1,
                height: 370,
              }}
            >
              <SalesChart data={salesData} />
            </Box>
          </Grid>

          {/* Revenue Chart */}
          <Grid item xs={12} sm={6} md={3}>
            <Box
              sx={{
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 1,
                height: 370,
              }}
            >
              <RevenueChart data={revenueData} />
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Stat Cards */}
        <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: 1,
                height: { xs: 'auto', md: 400 },
                overflowY: 'none',
                maxWidth: 545,
                marginTop:-25
              }}
    
            >
              <UsersTable />
            </Box>
          </Grid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
