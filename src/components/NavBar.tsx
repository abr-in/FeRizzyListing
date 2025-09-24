'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { Home, Favorite, Person, Menu } from '@mui/icons-material';

const NavBar: React.FC = () => {
  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderBottom: '1px solid #e5e7eb'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
        {/* Logo Section */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography 
            variant="h4" 
            component="div" 
            sx={{ 
              fontWeight: 'bold',
              color: '#2563eb',
              fontSize: { xs: '1.5rem', md: '2rem' }
            }}
          >
            Rizzy
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              ml: 1, 
              color: '#6b7280',
              display: { xs: 'none', sm: 'block' }
            }}
          >
            Rentals
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
          <Button 
            startIcon={<Home />}
            sx={{ 
              color: '#374151',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { backgroundColor: '#f3f4f6' }
            }}
          >
            Properties
          </Button>
          <Button 
            sx={{ 
              color: '#374151',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { backgroundColor: '#f3f4f6' }
            }}
          >
            About
          </Button>
          <Button 
            sx={{ 
              color: '#374151',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { backgroundColor: '#f3f4f6' }
            }}
          >
            Contact
          </Button>
          <IconButton 
            sx={{ 
              color: '#374151',
              '&:hover': { backgroundColor: '#f3f4f6' }
            }}
          >
            <Favorite />
          </IconButton>
          <Button 
            variant="contained"
            startIcon={<Person />}
            sx={{ 
              backgroundColor: '#2563eb',
              textTransform: 'none',
              fontWeight: 500,
              px: 3,
              '&:hover': { backgroundColor: '#1d4ed8' }
            }}
          >
            Sign In
          </Button>
        </Box>

        {/* Mobile Menu Button */}
        <IconButton 
          sx={{ 
            display: { xs: 'block', md: 'none' },
            color: '#374151'
          }}
        >
          <Menu />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
