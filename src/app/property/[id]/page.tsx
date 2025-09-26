'use client';

import React from 'react';
import { Box, CircularProgress, Alert, Container, Typography, Button } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useParams, useRouter } from 'next/navigation';
import NavBar from '../../../components/NavBar';

import { useProperty } from '../../../hooks/useProperty';
import PropertyDetails from '@/components/PropertyDetails';

export default function PropertyPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params.id as string;
  
  const { property, loading, error, updatePropertyLike } = useProperty(propertyId);

  const handleGoBack = () => {
    // Close the current tab if it was opened from another tab
    if (window.history.length > 1) {
      router.back();
    } else {
      // If this is the only page in history, redirect to home
      router.push('/');
    }
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
        <NavBar />
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
            <Box sx={{ textAlign: 'center' }}>
              <CircularProgress size={60} sx={{ mb: 2 }} />
              <Typography variant="h6" sx={{ color: '#6b7280' }}>
                Loading property details...
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
        <NavBar />
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Alert severity="error" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              {error}
            </Alert>
            <Button
              variant="contained"
              startIcon={<ArrowBack />}
              onClick={handleGoBack}
              sx={{ backgroundColor: '#2563eb' }}
            >
              Go Back
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  if (!property) {
    return (
      <Box sx={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
        <NavBar />
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" sx={{ color: '#6b7280', mb: 4 }}>
              Property not found
            </Typography>
            <Button
              variant="contained"
              startIcon={<ArrowBack />}
              onClick={handleGoBack}
              sx={{ backgroundColor: '#2563eb' }}
            >
              Go Back
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <NavBar />
      
      {/* Back Button */}
      <Container maxWidth="lg" sx={{ pt: 2 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={handleGoBack}
          sx={{ 
            color: '#6b7280',
            '&:hover': { backgroundColor: '#f3f4f6' }
          }}
        >
          Back to Properties
        </Button>
      </Container>

      {/* Property Details */}
      <PropertyDetails 
        property={property} 
        onLike={updatePropertyLike}
      />
    </Box>
  );
}
