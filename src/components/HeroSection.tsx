'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Container,
  InputAdornment,
  Chip,
  Stack
} from '@mui/material';
import { Search, LocationOn, Home } from '@mui/icons-material';

const HeroSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const popularLocations = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad'];

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
    // Add search functionality here
  };

  return (
    <Box 
      sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Pattern */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3
        }}
      />
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', color: 'white' }}>
          {/* Main Heading */}
          <Typography 
            variant="h2" 
            component="h1" 
            sx={{ 
              fontWeight: 'bold',
              mb: 2,
              fontSize: { xs: '2rem', md: '3.5rem' }
            }}
          >
            Find Your Perfect
            <Box component="span" sx={{ color: '#fbbf24', display: 'block' }}>
              Rental Home
            </Box>
          </Typography>

          {/* Subtitle */}
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 4,
              opacity: 0.9,
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Discover thousands of rental properties across India. From cozy apartments to spacious villas, find your next home with Rizzy.
          </Typography>

          {/* Search Bar */}
          <Box 
            sx={{ 
              backgroundColor: 'white',
              borderRadius: 2,
              p: 2,
              maxWidth: '700px',
              mx: 'auto',
              mb: 4,
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }}
          >
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexDirection: { xs: 'column', md: 'row' } }}>
              <TextField
                fullWidth
                placeholder="Search by city, locality, or landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: '#6b7280' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1,
                    backgroundColor: '#f9fafb'
                  }
                }}
              />
              <Button 
                variant="contained"
                size="large"
                startIcon={<Search />}
                onClick={handleSearch}
                sx={{ 
                  backgroundColor: '#2563eb',
                  px: 4,
                  py: 1.5,
                  minWidth: { xs: '100%', md: 'auto' },
                  '&:hover': { backgroundColor: '#1d4ed8' }
                }}
              >
                Search
              </Button>
            </Box>
          </Box>

          {/* Popular Locations */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
              Popular Locations:
            </Typography>
            <Stack 
              direction="row" 
              spacing={1} 
              justifyContent="center"
              flexWrap="wrap"
              sx={{ gap: 1 }}
            >
              {popularLocations.map((location) => (
                <Chip
                  key={location}
                  label={location}
                  onClick={() => setSearchQuery(location)}
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.3)',
                    }
                  }}
                />
              ))}
            </Stack>
          </Box>

          {/* Stats */}
          <Box 
            sx={{ 
              display: 'flex',
              justifyContent: 'center',
              gap: { xs: 2, md: 6 },
              flexDirection: { xs: 'column', sm: 'row' }
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#fbbf24' }}>
                10K+
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Properties
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#fbbf24' }}>
                50+
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Cities
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#fbbf24' }}>
                5K+
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Happy Tenants
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
