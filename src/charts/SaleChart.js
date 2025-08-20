import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Paper, Typography } from '@mui/material';
import { salesData } from '../data/dashboardData';

const SalesChart = () => (
  <Paper sx={{ p: 1, minWidth: 270}}>
    <Typography variant="h6">Monthly Sales</Typography>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={salesData}
        margin={{ top: 10, right: 15, left:-20, bottom: 0 }}
      >
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="month"
        interval={0}
        angle={-90}
        textAnchor="end"
        height={60} />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#1976d2"
          strokeWidth={2}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </Paper>
);

export default SalesChart;
