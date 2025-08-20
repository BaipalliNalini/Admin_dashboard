import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Paper, Typography } from '@mui/material';
import { revenueData } from '../data/dashboardData';
const RevenueChart = () => {
  return (
    <Paper sx={{ p: 1, minWidth: 270 }}>
      <Typography variant="h6">Monthly Revenue</Typography>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={revenueData}
        margin={{ top: 10, right: 15, left:-15, bottom: 0 }}>
          <CartesianGrid stroke="#ccc" />
          <XAxis
            dataKey="month"
            interval={0}
            angle={-90}
            textAnchor="end"
            height={60}
          />
          <YAxis/>
          <Tooltip />
          <Bar dataKey="revenue" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default RevenueChart;
