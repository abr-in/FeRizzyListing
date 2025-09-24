'use client';

import React, { useState } from 'react';
import { Box, Container, Typography } from '@mui/material';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';
import FilterBar from '../components/FilterBar';
import PropertyCard from '../components/PropertyCard';

// Sample property data
const sampleProperties = [
  {
    id: '1',
    title: 'Luxury 2BHK Apartment in Bandra West',
    price: 45000,
    location: 'Bandra West, Mumbai',
    area: '850 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Fully Furnished',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400'
    ],
    amenities: ['Parking', 'Gym', 'Security', 'Wifi', 'Swimming Pool'],
    availability: 'Immediate',
    owner: {
      name: 'Rajesh Kumar',
      verified: true
    },
    isLiked: false
  },
  {
    id: '2',
    title: 'Spacious 3BHK Villa in Koramangala',
    price: 35000,
    location: 'Koramangala, Bangalore',
    area: '1200 sq ft',
    bhk: '3 BHK',
    bathrooms: 3,
    furnishing: 'Semi Furnished',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'
    ],
    amenities: ['Parking', 'Garden', 'Security', 'Power Backup'],
    availability: 'Within 15 days',
    owner: {
      name: 'Priya Sharma',
      verified: true
    },
    isLiked: true
  },
  {
    id: '3',
    title: 'Modern 1BHK Studio in Gurgaon',
    price: 25000,
    location: 'Cyber City, Gurgaon',
    area: '600 sq ft',
    bhk: '1 BHK',
    bathrooms: 1,
    furnishing: 'Fully Furnished',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'
    ],
    amenities: ['Parking', 'Gym', 'Wifi', 'Lift'],
    availability: 'Immediate',
    owner: {
      name: 'Amit Singh',
      verified: false
    },
    isLiked: false
  },
  {
    id: '4',
    title: 'Elegant 2BHK Flat in Andheri East',
    price: 38000,
    location: 'Andheri East, Mumbai',
    area: '750 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400'],
    amenities: ['Security', 'Lift', 'Power Backup', 'Maintenance Staff'],
    availability: 'Within 30 days',
    owner: {
      name: 'Sneha Patel',
      verified: true
    },
    isLiked: false
  },
  {
    id: '5',
    title: 'Cozy 1RK in Powai with Lake View',
    price: 18000,
    location: 'Powai, Mumbai',
    area: '400 sq ft',
    bhk: '1 RK',
    bathrooms: 1,
    furnishing: 'Unfurnished',
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400'],
    amenities: ['Security', 'Parking', 'Garden'],
    availability: 'Immediate',
    owner: {
      name: 'Vikram Mehta',
      verified: true
    },
    isLiked: false
  },
  {
    id: '6',
    title: 'Premium 4BHK Penthouse in Whitefield',
    price: 65000,
    location: 'Whitefield, Bangalore',
    area: '1800 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Club House', 'Lift'],
    availability: 'Within 15 days',
    owner: {
      name: 'Arjun Reddy',
      verified: true
    },
    isLiked: true
  },
  {
    id: '7',
    title: 'Premium 4BHK Penthouse in Whitefield',
    price: 65000,
    location: 'Whitefield, Bangalore',
    area: '1800 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Club House', 'Lift'],
    availability: 'Within 15 days',
    owner: {
      name: 'Arjun Reddy',
      verified: true
    },
    isLiked: true
  },
  {
    id: '8',
    title: 'Premium 4BHK Penthouse in Whitefield',
    price: 65000,
    location: 'Whitefield, Bangalore',
    area: '1800 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Club House', 'Lift'],
    availability: 'Within 15 days',
    owner: {
      name: 'Arjun Reddy',
      verified: true
    },
    isLiked: true
  },
  {
    id: '9',
    title: 'Premium 4BHK Penthouse in Whitefield',
    price: 65000,
    location: 'Whitefield, Bangalore',
    area: '1800 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Club House', 'Lift'],
    availability: 'Within 15 days',
    owner: {
      name: 'Arjun Reddy',
      verified: true
    },
    isLiked: true
  },
  {
    id: '10',
    title: 'Premium 4BHK Penthouse in Whitefield',
    price: 65000,
    location: 'Whitefield, Bangalore',
    area: '1800 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Club House', 'Lift'],
    availability: 'Within 15 days',
    owner: {
      name: 'Arjun Reddy',
      verified: true
    },
    isLiked: true
  }
];

export default function Home() {
  const [properties, setProperties] = useState(sampleProperties);

  const handleLike = (propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, isLiked: !property.isLiked }
          : property
      )
    );
  };

  const handleContact = (propertyId: string) => {
    console.log('Contacting for property:', propertyId);
    // Add contact functionality here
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
      <Container maxWidth="lg" sx={{ py: 4}}>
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

        {/* Property Grid */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 2, // Equal vertical and horizontal spacing (16px)
          rowGap: 2, // Explicit vertical spacing
          columnGap: 2, // Explicit horizontal spacing
          justifyContent: 'center',
          alignItems: 'start'
        }}>
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onLike={handleLike}
              onContact={handleContact}
            />
          ))}
        </Box>

        {/* Load More Section */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="body1" sx={{ color: '#6b7280', mb: 2 }}>
            Showing {properties.length} of 1000+ properties
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
  