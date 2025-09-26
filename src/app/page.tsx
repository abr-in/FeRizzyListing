'use client';

import React, { useRef } from 'react';
import { Box, Container, Typography, CircularProgress, Alert } from '@mui/material';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';
import FilterBar from '../components/FilterBar';
import PropertyCard from '../components/PropertyCard';
import Pagination from '../components/Pagination';
import { useProperties } from '../hooks/useProperties';


export default function Home() {
  const { properties, pagination, loading, error, fetchProperties, updatePropertyLike } = useProperties(1, 12);
  const propertiesSectionRef = useRef<HTMLDivElement>(null);

  const handleLike = (propertyId: string) => {
    updatePropertyLike(propertyId);
  };

  const handleContact = (propertyId: string) => {
    console.log('Contacting for property:', propertyId);
    // Add contact functionality here
  };

  const handleCardClick = (propertyId: string) => {
    // Open property details in a new tab
    window.open(`/property/${propertyId}`, '_blank');
  };

  const handlePageChange = (page: number) => {
    fetchProperties(page);
    // Scroll to properties section when page changes
    if (propertiesSectionRef.current) {
      propertiesSectionRef.current.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Navigation */}
      <NavBar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Filter Bar */}
      <FilterBar />
      
      {/* Properties Section */}
      <Container maxWidth="lg" sx={{ py: 4}} ref={propertiesSectionRef}>
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h4" 
            component="h2" 
            sx={{ 
              fontWeight: 'bold',
              color: '#1f2937',
              mb: 1
            }}
          >
            Featured Properties
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: '#6b7280',
              mb: 3
            }}
          >
            Discover your perfect rental home from our curated selection
          </Typography>
        </Box>

        {/* Error State */}
        {error && (
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
        )}

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={40} />
          </Box>
        )}

        {/* Property Grid */}
        {!loading && !error && (
          <>
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 2, // Equal vertical and horizontal spacing (16px)
              rowGap: 2, // Explicit vertical spacing
              columnGap: 2, // Explicit horizontal spacing
              justifyContent: 'center',
              alignItems: 'start',
              minHeight: properties.length === 0 ? '200px' : 'auto'
            }}>
              {properties.length === 0 ? (
                <Box sx={{ 
                  gridColumn: '1 / -1', 
                  textAlign: 'center', 
                  py: 8 
                }}>
                  <Typography variant="h6" sx={{ color: '#6b7280', mb: 2 }}>
                    No properties found
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                    Try adjusting your search criteria
                  </Typography>
                </Box>
              ) : (
                properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onLike={handleLike}
                    onContact={handleContact}
                    onCardClick={handleCardClick}
                  />
                ))
              )}
            </Box>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
                totalProperties={pagination.totalProperties}
                limit={pagination.limit}
              />
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
  