import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  useMediaQuery,
  Box
} from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';

const drawerWidth = 220;

const Slidebar = () => {
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const drawerContent = (
    <List>
      <ListItem button component={Link} to="/" onClick={() => setOpen(false)}>
        <ListItemText primary="Dashboard" sx={{ color: 'white' }} />
      </ListItem>
      <ListItem button component={Link} to="/users" onClick={() => setOpen(false)}>
        <ListItemText primary="Users" sx={{ color: 'white' }} />
      </ListItem>
      <ListItem button component={Link} to="/sales" onClick={() => setOpen(false)}>
        <ListItemText primary="Sales" sx={{ color: 'white' }} />
      </ListItem>
      <ListItem button component={Link} to="/revenue" onClick={() => setOpen(false)}>
        <ListItemText primary="Revenue" sx={{ color: 'white' }} />
      </ListItem>
    </List>
  );

  return (
    <>
      {isMobile && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: 56,
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            zIndex: 1300,
            px: 1,
          }}
        >
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Box>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        anchor="left"
        open={isMobile ? open : true}
        onClose={toggleDrawer}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            bgcolor: 'primary.main',
            color: 'white' 
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Slidebar;
