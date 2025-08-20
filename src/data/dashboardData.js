// Chart Data
export const salesData = [
  { month: 'Jan', sales: 5 },
  { month: 'Feb', sales: 5 },
  { month: 'Mar', sales: 5 },
  { month: 'Apr', sales: 3 },
  { month: 'May', sales: 6 },
  { month: 'Jun', sales: 4 },
  { month: 'Jul', sales: 7 },
  { month: 'Aug', sales: 6 },
  { month: 'Sep', sales: 5 },
  { month: 'Oct', sales: 4 },
  { month: 'Nov', sales: 6 },
  { month: 'Dec', sales: 7 }
];

export const revenueData = [
  { month: 'Jan', revenue: 2000 },
  { month: 'Feb', revenue: 1900 },
  { month: 'Mar', revenue: 1800 },
  { month: 'Apr', revenue: 1500 },
  { month: 'May', revenue: 2400 },
  { month: 'Jun', revenue: 2100 },
  { month: 'Jul', revenue: 3000 },
  { month: 'Aug', revenue: 2700 },
  { month: 'Sep', revenue: 2500 },
  { month: 'Oct', revenue: 2200 },
  { month: 'Nov', revenue: 2600 },
  { month: 'Dec', revenue: 3100 }
];

// Table Columns
export const columns = [
  { field: 'id', headerName: 'ID', width: 50 },
  { field: 'username', headerName: 'Name', width:100 },
  { field: 'month', headerName: 'Month', width: 100 },
  { field: 'sales', headerName: 'products', width: 100 },
  {
    field: 'amount',
    headerName: 'Amount',
    width: 100,
    renderCell: (params) => `₹${params.value.toLocaleString()}`
  }
];

// Users Table Data (12 months)
export const rows = [
  { id: 1, username: 'nalini', month: 'Jan', sales: 3, amount: 1200 },
  { id: 2, username: 'sitha',  month: 'Jan', sales: 2, amount: 800 },
  { id: 3, username: 'priya dey', month: 'Feb', sales: 4, amount: 1500 },
  { id: 4, username: 'srujana', month: 'Feb', sales: 1, amount: 400 },
  { id: 5, username: 'jyothsna', month: 'Mar', sales: 2, amount: 700 },
  { id: 6, username: 'sitha', month: 'Mar', sales: 3, amount: 1100 },
  { id: 7, username: 'priya dey', month: 'Apr', sales: 1, amount: 500 },
  { id: 8, username: 'srujana', month: 'Apr', sales: 2, amount: 1000 },
  { id: 9, username: 'nalini', month: 'May', sales: 3, amount: 1300 },
  { id: 10, username: 'jyothsna', month: 'May', sales: 3, amount: 1100 },
  { id: 11, username: 'sitha', month: 'Jun', sales: 2, amount: 900 },
  { id: 12, username: 'priya dey', month: 'Jun', sales: 2, amount: 1200 },
  { id: 13, username: 'srujana', month: 'Jul', sales: 4, amount: 1700 },
  { id: 14, username: 'nalini', month: 'Jul', sales: 3, amount: 1300 },
  { id: 15, username: 'sitha', month: 'Aug', sales: 3, amount: 1400 },
  { id: 16, username: 'jyothsna', month: 'Aug', sales: 3, amount: 1300 },
  { id: 17, username: 'priya dey', month: 'Sep', sales: 3, amount: 1500 },
  { id: 18, username: 'srujana', month: 'Sep', sales: 2, amount: 1000 },
  { id: 19, username: 'nalini', month: 'Oct', sales: 2, amount: 900 },
  { id: 20, username: 'sitha', month: 'Oct', sales: 2, amount: 1300 },
  { id: 21, username: 'jyothsna', month: 'Nov', sales: 4, amount: 1600 },
  { id: 22, username: 'priya dey', month: 'Nov', sales: 2, amount: 1000 },
  { id: 23, username: 'srujana', month: 'Dec', sales: 3, amount: 1600 },
  { id: 24, username: 'nalini', month: 'Dec', sales: 4, amount: 1500 }
];
