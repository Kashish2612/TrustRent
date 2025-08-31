import React from "react";
import { useNavigate } from 'react-router-dom';
import {
  AppBar, Toolbar, IconButton, Badge, Menu, MenuItem, Typography,
  Box, Avatar, Drawer, List, ListItem, ListItemText, CssBaseline
} from "@mui/material";
import {
  Menu as MenuIcon, Notifications, Mail
} from "@mui/icons-material";
import SettingsSuggestOutlinedIcon from '@mui/icons-material/SettingsSuggestOutlined';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import LogoutIcon from '@mui/icons-material/Logout';
import ListIcon from '@mui/icons-material/List';
import PaymentIcon from '@mui/icons-material/Payment';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import FeedbackIcon from '@mui/icons-material/Feedback';
import HomeIcon from '@mui/icons-material/Home';
// import pet1 from './Image/pet1.png';
// import man from './Image/man.png';
// import files from './Image/files.png';
// import services from './Image/services.png';
import CategoryIcon from '@mui/icons-material/Category';
import InputLabel from '@mui/material/InputLabel';
// import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';
const drawerWidth = 250;

const Header = ({ drawerOpen, toggleDrawer }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const navigate = useNavigate();

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
        sx={{
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => navigate('/')}>
            <HomeIcon /><ListItemText primary="Dashboard" sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/manageUser')}>
            <ManageAccountsIcon /><ListItemText primary="Manage User" sx={{ ml: 1 }} />
          </ListItem>
         
          <ListItem button>
            <CategoryIcon />
            
            <FormControl fullWidth >
        <InputLabel id="demo-simple-select-label">Manage Category</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={age}
          label="Age"
          onChange={handleChange}
        >
          {/* <em>hhjh</em> */}
          <MenuItem value="Electronic" onClick={()=>navigate('/electronic')} >Electonic</MenuItem>
          <MenuItem value="Clothes" onClick={()=>navigate('/clothes')}>Clothes</MenuItem>
          <MenuItem value="Furniture" onClick={()=>navigate('/furniture')}>Furniture</MenuItem>
          <MenuItem value="Tools" onClick={()=>navigate('/tools')}>Tools</MenuItem>

          <MenuItem value="Vehicales" onClick={()=>navigate('/vehicales')}>Vehicales </MenuItem>
          

        </Select>
      </FormControl>
      {/* <ListItemText primary="Manage Category" sx={{ ml: 1 }} /> */}
          </ListItem>
          <ListItem button onClick={() => navigate('/manageOrder')}>
            <BorderColorOutlinedIcon /><ListItemText primary="Manage Order" sx={{ ml: 1 }} />
          </ListItem>
         
          <ListItem button onClick={() => navigate('/manageOwnerList')}>
            {/* <img  alt="Manage Pet" width="24" height="24" /> */}<FormatListBulletedIcon/>
            <ListItemText primary="Product Owner List " sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/manageBooking')}>
            <BookmarkBorderOutlinedIcon /><ListItemText primary="Manage booking " sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/services')}>
            < MiscellaneousServicesIcon/>
            <ListItemText primary="Services" sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/payment')}>
            <PaymentIcon /><ListItemText primary="Payments" sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/reporting')}>
            <AnalyticsIcon /><ListItemText primary="Reporting" sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/feedback')}>
            <FeedbackIcon /><ListItemText primary="Feedback" sx={{ ml: 1 }} />
          </ListItem>
          <ListItem button onClick={() => navigate('/')}>
            <LogoutIcon /><ListItemText primary="Logout" sx={{ ml: 1 }} />
          </ListItem>
        </List>
      </Drawer>

      <Box
        sx={{
          flexGrow: 1,
          transition: "margin 0.3s",
          marginLeft: drawerOpen ? `${drawerWidth}px` : 0,
        }}
      >
        <AppBar
          position="fixed"
          sx={{
            backgroundColor: "#fff",
            color: "#2c3e50",
            boxShadow: 2,
            zIndex: 1201,
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between", backgroundColor: "#FAFAFA " }}>
            <Box display="flex" alignItems="center">
              <Box sx={{ mt: 2 }}>
                {/* <img  alt="Pet Heaven" width="40" height="40" /> */}
              </Box>
              <Typography
                variant="h6"
                sx={{
                  ml: 1,
                  fontWeight: "bold",
                  fontFamily: "Nunito, sans-serif",
                  fontSize: "30px",
                }}
              >
               Trust Rent
              </Typography>
              <IconButton
                sx={{ marginLeft: "5px" }}
                edge="start"
                color="inherit"
                onClick={() => toggleDrawer(!drawerOpen)}
              >
                <MenuIcon sx={{ fontSize: "36px" }} />
              </IconButton>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <IconButton color="inherit">
                <Badge badgeContent={4} color="primary">
                  <Notifications />
                </Badge>
              </IconButton>
              <IconButton color="inherit">
                <Badge badgeContent={3} color="success">
                  <Mail />
                </Badge>
              </IconButton>
              <IconButton  onClick={handleProfileMenuOpen}>
                <img  alt="Pet Heaven" width="40" height="40" style={{ borderRadius: "50%" }} />
                {/* <Typography fontSize="18px" color="error" sx={{ ml: 1 }}>Vishal</Typography> */}
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem onClick={() => navigate('/my-profile')}>
                  <Avatar  sx={{ mr: 1 }} /> My Profile
                </MenuItem>
                {/* <MenuItem onClick={handleMenuClose}>Account Settings</MenuItem> */}
                {/* <MenuItem onClick={handleMenuClose}>Need Help?</MenuItem> */}
                <MenuItem onClick={handleMenuClose}>Sign Out</MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </AppBar>
        <Toolbar />

    


        {/* <Typography>Hello</Typography> */}
      </Box>
     
    </Box>
  );
};

export default Header;