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
  Stack,
  alpha,
  useTheme,
  Divider,
} from '@mui/material';
import { Search, LocationOn, HomeWork, LocationCity, SentimentSatisfiedAlt } from '@mui/icons-material';

// Data can be kept separate for better organization
const POPULAR_LOCATIONS = ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad'];

const STATS = [
  { icon: <HomeWork />, value: '10K+', label: 'Properties' },
  { icon: <LocationCity />, value: '50+', label: 'Cities' },
  { icon: <SentimentSatisfiedAlt />, value: '5K+', label: 'Happy Tenants' },
];

const HeroSection: React.FC = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    // Implement search logic
    console.log('Searching for:', searchQuery);
  };

  return (
    <Box
      sx={{
        minHeight: '80vh',
        py: { xs: 8, md: 12 },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 100%)',
        color: 'white',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            'url(\'data:image/svg+xml,%3Csvg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c-5.523 0-10-4.477-10-10zm10 2c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8zm-30-32c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm10 2c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\')',
          opacity: 0.3,
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={6} alignItems="center" sx={{ textAlign: 'center' }}>
          
          {/* Main Heading & Subtitle */}
          <Stack spacing={2} alignItems="center">
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '2.5rem', sm: '3rem', md: '4rem' },
                letterSpacing: '-1px',
                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
              }}
            >
              Find Your Perfect Home,
              <Box
                component="span"
                sx={{
                  display: 'block',
                  background: 'linear-gradient(45deg, #f59e0b, #ef4444)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Effortlessly.
              </Box>
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: '650px',
                color: alpha(theme.palette.common.white, 0.85),
                fontWeight: 300,
              }}
            >
              Discover thousands of rental properties across India. From cozy apartments to spacious villas, your next home is just a search away.
            </Typography>
          </Stack>

          {/* Search Bar with Glassmorphism Effect */}
          <Box
            sx={{
              width: '100%',
              maxWidth: '750px',
              p: 2,
              borderRadius: '16px',
              background: alpha(theme.palette.common.white, 0.1),
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(theme.palette.common.white, 0.2)}`,
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            }}
          >
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
              <TextField
                fullWidth
                placeholder="Search by city, locality, or landmark..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: alpha(theme.palette.common.white, 0.7) }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    borderRadius: '12px',
                    background: alpha(theme.palette.common.black, 0.2),
                    '& fieldset': { borderColor: 'transparent' },
                    '&:hover fieldset': { borderColor: alpha(theme.palette.common.white, 0.3) },
                    '&.Mui-focused fieldset': { borderColor: '#f59e0b' },
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: alpha(theme.palette.common.white, 0.6),
                    opacity: 1,
                  },
                }}
              />
              <Button
                variant="contained"
                size="large"
                startIcon={<Search />}
                onClick={handleSearch}
                sx={{
                  width: { xs: '100%', md: 'auto' },
                  py: '14px',
                  px: 5,
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  color: 'white',
                  background: 'linear-gradient(45deg, #f59e0b, #ef4444)',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 4px 20px rgba(239, 68, 68, 0.5)',
                  },
                }}
              >
                Search
              </Button>
            </Stack>
          </Box>

          {/* Popular Locations */}
          <Stack spacing={2} alignItems="center" sx={{ width: '100%' }}>
            <Typography variant="body1" sx={{ color: alpha(theme.palette.common.white, 0.8) }}>
              Popular Locations:
            </Typography>
            <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" sx={{ gap: 1 }}>
              {POPULAR_LOCATIONS.map((location) => (
                <Chip
                  key={location}
                  label={location}
                  onClick={() => setSearchQuery(location)}
                  sx={{
                    color: 'white',
                    cursor: 'pointer',
                    background: alpha(theme.palette.common.white, 0.1),
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${alpha(theme.palette.common.white, 0.2)}`,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: alpha(theme.palette.common.white, 0.2),
                      transform: 'translateY(-2px)',
                    },
                  }}
                />
              ))}
            </Stack>
          </Stack>

          {/* Stats Section */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 4, sm: 6, md: 8 }}
            divider={<Divider orientation="vertical" flexItem sx={{ borderColor: alpha(theme.palette.common.white, 0.2) }} />}
          >
            {STATS.map((stat) => (
              <Stack key={stat.label} spacing={1} alignItems="center">
                {React.cloneElement(stat.icon, { sx: { fontSize: 32, color: '#f59e0b' } })}
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: alpha(theme.palette.common.white, 0.7) }}>
                  {stat.label}
                </Typography>
              </Stack>
            ))}
          </Stack>

        </Stack>
      </Container>
    </Box>
  );
};

export default HeroSection;