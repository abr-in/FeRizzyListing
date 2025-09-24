'use client';

import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Button,
  Divider,
  Avatar,
  Stack
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  LocationOn,
  Home,
  Bathtub,
  DirectionsCar,
  Wifi,
  FitnessCenter,
  Security,
  Phone,
  WhatsApp,
  Verified
} from '@mui/icons-material';

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    price: number;
    location: string;
    area: string;
    bhk: string;
    bathrooms: number;
    furnishing: string;
    images: string[];
    amenities: string[];
    availability: string;
    owner: {
      name: string;
      avatar?: string;
      verified: boolean;
    };
    isLiked?: boolean;
  };
  onLike?: (propertyId: string) => void;
  onContact?: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  onLike, 
  onContact 
}) => {
  const amenityIcons: { [key: string]: React.ReactElement } = {
    'Parking': <DirectionsCar fontSize="small" />,
    'Wifi': <Wifi fontSize="small" />,
    'Gym': <FitnessCenter fontSize="small" />,
    'Security': <Security fontSize="small" />,
  };

  const handleLike = () => {
    if (onLike) {
      onLike(property.id);
    }
  };

  const handleContact = () => {
    if (onContact) {
      onContact(property.id);
    }
  };

  return (
    <Card 
      sx={{ 
        maxWidth: 380,
        borderRadius: 2,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
          transform: 'translateY(-2px)'
        },
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Image Section */}
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="240"
          image={property.images[0] || '/api/placeholder/380/240'}
          alt={property.title}
          sx={{ objectFit: 'cover' }}
        />
        
        {/* Overlay Elements */}
        <Box 
          sx={{ 
            position: 'absolute',
            top: 12,
            left: 12,
            right: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start'
          }}
        >
          <Chip 
            label={property.furnishing}
            size="small"
            sx={{ 
              backgroundColor: 'rgba(255,255,255,0.9)',
              fontWeight: 500,
              fontSize: '0.75rem'
            }}
          />
          <IconButton 
            onClick={handleLike}
            sx={{ 
              backgroundColor: 'rgba(255,255,255,0.9)',
              '&:hover': { backgroundColor: 'rgba(255,255,255,1)' }
            }}
          >
            {property.isLiked ? (
              <Favorite sx={{ color: '#ef4444' }} />
            ) : (
              <FavoriteBorder />
            )}
          </IconButton>
        </Box>

        {/* Price Badge */}
        <Box 
          sx={{ 
            position: 'absolute',
            bottom: 12,
            left: 12,
            backgroundColor: '#2563eb',
            color: 'white',
            px: 2,
            py: 1,
            borderRadius: 1,
            fontWeight: 'bold'
          }}
        >
          <Typography variant="h6" sx={{ fontSize: '1.1rem' }}>
            ₹{property.price.toLocaleString()}/month
          </Typography>
        </Box>
      </Box>

      <CardContent sx={{ p: 2.5 }}>
        {/* Property Title */}
        <Typography 
          variant="h6" 
          component="h3"
          sx={{ 
            fontWeight: 600,
            mb: 1,
            fontSize: '1.1rem',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {property.title}
        </Typography>

        {/* Location */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, color: '#64748b' }}>
          <LocationOn fontSize="small" sx={{ mr: 0.5 }} />
          <Typography variant="body2">
            {property.location}
          </Typography>
        </Box>

        {/* Property Details */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Home fontSize="small" sx={{ color: '#64748b' }} />
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {property.bhk}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Bathtub fontSize="small" sx={{ color: '#64748b' }} />
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {property.bathrooms} Bath
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#64748b' }}>
            {property.area}
          </Typography>
        </Box>

        {/* Amenities */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ color: '#64748b', mb: 1, fontSize: '0.875rem' }}>
            Amenities:
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {property.amenities.slice(0, 4).map((amenity, index) => (
              <Chip
                key={index}
                icon={amenityIcons[amenity]}
                label={amenity}
                size="small"
                variant="outlined"
                sx={{ 
                  fontSize: '0.75rem',
                  height: 24,
                  '& .MuiChip-icon': { fontSize: '0.875rem' }
                }}
              />
            ))}
            {property.amenities.length > 4 && (
              <Chip
                label={`+${property.amenities.length - 4} more`}
                size="small"
                variant="outlined"
                sx={{ fontSize: '0.75rem', height: 24 }}
              />
            )}
          </Stack>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Owner Info & Actions */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar 
              src={property.owner.avatar} 
              sx={{ width: 32, height: 32 }}
            >
              {property.owner.name.charAt(0)}
            </Avatar>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                  {property.owner.name}
                </Typography>
                {property.owner.verified && (
                  <Verified sx={{ fontSize: '1rem', color: '#10b981' }} />
                )}
              </Box>
              <Typography variant="caption" sx={{ color: '#64748b' }}>
                Owner
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton 
              size="small"
              sx={{ 
                backgroundColor: '#25d366',
                color: 'white',
                '&:hover': { backgroundColor: '#22c55e' }
              }}
            >
              <WhatsApp fontSize="small" />
            </IconButton>
            <Button
              variant="contained"
              size="small"
              startIcon={<Phone />}
              onClick={handleContact}
              sx={{ 
                backgroundColor: '#2563eb',
                textTransform: 'none',
                fontSize: '0.875rem',
                px: 2,
                '&:hover': { backgroundColor: '#1d4ed8' }
              }}
            >
              Contact
            </Button>
          </Box>
        </Box>

        {/* Availability */}
        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e2e8f0' }}>
          <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.875rem' }}>
            Available: <span style={{ color: '#10b981', fontWeight: 500 }}>{property.availability}</span>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
