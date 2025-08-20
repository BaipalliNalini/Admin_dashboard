import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Paper, Typography } from '@mui/material';
import { columns, rows } from '../data/dashboardData';

const UsersTable = () => {
  // Disable sorting for all columns
  const modifiedColumns = columns.map(col => ({
    ...col,
    sortable: false,      // disable sorting
    filterable: false,    // disable filtering
    disableColumnMenu: true, // disable column menu (3-dot options)
  }));

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Monthly breakdown of individual users with their products and Amount spent.
        </Typography>
      </Box>

      <Box sx={{ width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={modifiedColumns}
          pagination
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { pageSize: 3, page: 0 } },
          }}
          disableColumnFilter
          disableColumnSelector
          disableDensitySelector
          disableColumnMenu
          hideFooterSelectedRowCount
        />
      </Box>
    </Paper>
  );
};

export default UsersTable;
