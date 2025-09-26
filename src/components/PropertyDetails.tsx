'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  Chip,
  IconButton,
  Button,
  Avatar,
  Stack,
  Paper,
  List,
  ListItem,
  Dialog,
  DialogContent,
  DialogTitle,
  Tabs,
  Tab,
  Badge,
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
  Verified,
  Share,
  Square,
  Close,
  Bed,
  Kitchen,
  Weekend,
  Shower,
  ArrowBackIos,
  ArrowForwardIos,
  CalendarToday,
  CurrencyRupee,
  Map,
  Architecture,
} from '@mui/icons-material';
import { DetailedProperty } from '../hooks/useProperty';

interface PropertyDetailsProps {
  property: DetailedProperty;
  onLike: () => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`property-tabpanel-${index}`}
      aria-labelledby={`property-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property, onLike }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const amenityIcons: { [key: string]: React.ReactElement } = {
    Parking: <DirectionsCar fontSize="small" />,
    Wifi: <Wifi fontSize="small" />,
    Gym: <FitnessCenter fontSize="small" />,
    Security: <Security fontSize="small" />,
    'Swimming Pool': <Weekend fontSize="small" />,
    'Club House': <Home fontSize="small" />,
    Lift: <Home fontSize="small" />,
    'Power Backup': <Home fontSize="small" />,
    Garden: <Home fontSize="small" />,
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setImageDialogOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleContact = () => {
    if (property.owner.phone) {
      window.open(`tel:${property.owner.phone}`, '_blank');
    }
  };

  const handleWhatsApp = () => {
    if (property.owner.phone) {
      const message = `Hi, I'm interested in your property: ${property.title}`;
      window.open(`https://wa.me/${property.owner.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* SECTION 1: Photos & Property Info - Horizontal Split */}
      <Paper elevation={2} sx={{ mb: 4, borderRadius: 3, overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', minHeight: '70vh' }}>
          {/* LEFT: Photo Gallery */}
          <Box sx={{ flex: '1 1 60%', position: 'relative', minHeight: '70vh' }}>
            {/* Main Image */}
            <Box sx={{ position: 'relative', height: '100%' }}>
              <CardMedia
                component="img"
                image={property.images[currentImageIndex]}
                alt={property.title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  cursor: 'pointer'
                }}
                onClick={() => handleImageClick(currentImageIndex)}
              />
              
              {/* Navigation Arrows */}
              {property.images.length > 1 && (
                <>
                  <IconButton
                    onClick={prevImage}
                    sx={{
                      position: 'absolute',
                      left: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      '&:hover': { backgroundColor: 'rgba(0,0,0,0.8)' },
                      width: 48,
                      height: 48,
                    }}
                  >
                    <ArrowBackIos />
                  </IconButton>
                  <IconButton
                    onClick={nextImage}
                    sx={{
                      position: 'absolute',
                      right: 16,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'rgba(0,0,0,0.6)',
                      color: 'white',
                      '&:hover': { backgroundColor: 'rgba(0,0,0,0.8)' },
                      width: 48,
                      height: 48,
                    }}
                  >
                    <ArrowForwardIos />
                  </IconButton>
                </>
              )}

              {/* Image Counter */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  right: 16,
                  backgroundColor: 'rgba(0,0,0,0.7)',
                  color: 'white',
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  {currentImageIndex + 1} / {property.images.length}
                </Typography>
              </Box>

              {/* Thumbnail Strip */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  display: 'flex',
                  gap: 1,
                  maxWidth: '60%',
                  overflowX: 'auto',
                  '&::-webkit-scrollbar': { display: 'none' },
                }}
              >
                {property.images.slice(0, 5).map((image, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    sx={{
                      width: 60,
                      height: 40,
                      borderRadius: 1,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: currentImageIndex === index ? '3px solid #2563eb' : '2px solid transparent',
                      flexShrink: 0,
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={image}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* RIGHT: Property Details */}
          <Box sx={{ flex: '1 1 40%', p: 4, backgroundColor: '#fafafa', display: 'flex', flexDirection: 'column' }}>
            {/* Header with Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1f2937', mb: 1 }}>
                  {property.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <LocationOn sx={{ color: '#2563eb', mr: 1, fontSize: 20 }} />
                  <Typography variant="body1" sx={{ color: '#6b7280', fontWeight: 500 }}>
                    {property.location}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton onClick={onLike} sx={{ backgroundColor: 'white', boxShadow: 1 }}>
                  {property.isLiked ? (
                    <Favorite sx={{ color: '#ef4444' }} />
                  ) : (
                    <FavoriteBorder />
                  )}
                </IconButton>
                <IconButton onClick={handleShare} sx={{ backgroundColor: 'white', boxShadow: 1 }}>
                  <Share />
                </IconButton>
              </Box>
            </Box>

            {/* Price Section */}
            <Paper elevation={1} sx={{ p: 3, mb: 3, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#2563eb', mb: 2 }}>
                ₹{property.price.toLocaleString()}/month
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <CurrencyRupee sx={{ fontSize: 16, color: '#6b7280' }} />
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Deposit: ₹{property.deposit.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarToday sx={{ fontSize: 16, color: '#6b7280' }} />
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Maintenance: ₹{property.maintenanceCharges.toLocaleString()}/month
                </Typography>
              </Box>
            </Paper>

            {/* Property Specifications */}
            <Paper elevation={1} sx={{ p: 3, mb: 3, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1f2937' }}>
                Property Specifications
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ flex: '1 1 120px', textAlign: 'center', p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Home sx={{ fontSize: 32, color: '#2563eb', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>BHK</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{property.bhk}</Typography>
                </Box>
                <Box sx={{ flex: '1 1 120px', textAlign: 'center', p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Square sx={{ fontSize: 32, color: '#2563eb', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>Area</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{property.area}</Typography>
                </Box>
                <Box sx={{ flex: '1 1 120px', textAlign: 'center', p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Bathtub sx={{ fontSize: 32, color: '#2563eb', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>Bathrooms</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{property.bathrooms}</Typography>
                </Box>
                <Box sx={{ flex: '1 1 120px', textAlign: 'center', p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                  <Weekend sx={{ fontSize: 32, color: '#2563eb', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>Furnishing</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{property.furnishing}</Typography>
                </Box>
              </Box>
            </Paper>

            {/* Availability */}
            <Paper elevation={1} sx={{ p: 3, mb: 3, backgroundColor: 'white', borderRadius: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1f2937' }}>
                Availability
              </Typography>
              <Chip
                label={property.availability}
                sx={{
                  backgroundColor: property.availability === 'Immediate' ? '#dcfce7' : '#fef3c7',
                  color: property.availability === 'Immediate' ? '#166534' : '#92400e',
                  fontWeight: 'bold',
                  mb: 2,
                  fontSize: '0.9rem',
                  height: 32,
                }}
              />
              <Typography variant="body2" sx={{ color: '#6b7280', mb: 1 }}>
                Available from: {property.availableFrom}
              </Typography>
              <Typography variant="body2" sx={{ color: '#6b7280' }}>
                Property age: {property.propertyAge}
              </Typography>
            </Paper>

            {/* Owner Contact */}
            <Paper elevation={1} sx={{ p: 3, backgroundColor: 'white', borderRadius: 2, flexGrow: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#1f2937' }}>
                Owner Contact
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar src={property.owner.avatar} sx={{ width: 50, height: 50, mr: 2 }} />
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {property.owner.name}
                    </Typography>
                    {property.owner.verified && (
                      <Verified sx={{ color: '#10b981', fontSize: 18 }} />
                    )}
                  </Box>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    {property.owner.verified ? 'Verified Owner' : 'Owner'}
                  </Typography>
                </Box>
              </Box>
              <Stack spacing={2}>
                <Button
                  variant="contained"
                  startIcon={<Phone />}
                  onClick={handleContact}
                  sx={{ backgroundColor: '#2563eb', '&:hover': { backgroundColor: '#1d4ed8' } }}
                  fullWidth
                >
                  Call Owner
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<WhatsApp />}
                  onClick={handleWhatsApp}
                  sx={{ color: '#25d366', borderColor: '#25d366', '&:hover': { borderColor: '#22c55e', backgroundColor: '#f0fdf4' } }}
                  fullWidth
                >
                  WhatsApp
                </Button>
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Paper>

      {/* SECTION 2: Overview, Location, Floor Plan */}
      <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            backgroundColor: '#f8fafc',
            '& .MuiTab-root': {
              fontWeight: 'bold',
              fontSize: '1rem',
              textTransform: 'none',
            }
          }}
        >
          <Tab 
            label="Overview" 
            icon={<Home />} 
            iconPosition="start"
            sx={{ minHeight: 64 }}
          />
          <Tab 
            label="Location" 
            icon={<Map />} 
            iconPosition="start"
            sx={{ minHeight: 64 }}
          />
          <Tab 
            label="Floor Plan" 
            icon={<Architecture />} 
            iconPosition="start"
            sx={{ minHeight: 64 }}
          />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <Box sx={{ p: 2 }}>
            {/* Description */}
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, color: '#1f2937' }}>
              Property Overview
            </Typography>
            <Typography variant="body1" sx={{ color: '#6b7280', mb: 4, lineHeight: 1.8, fontSize: '1.1rem' }}>
              {property.description}
            </Typography>

            {/* Amenities */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: '#1f2937' }}>
              Available Amenities
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
              {property.amenities.map((amenity, index) => (
                <Chip
                  key={index}
                  icon={amenityIcons[amenity] || <Home fontSize="small" />}
                  label={amenity}
                  sx={{
                    backgroundColor: '#e0f2fe',
                    color: '#0277bd',
                    fontWeight: 500,
                    '& .MuiChip-icon': { color: '#0277bd' },
                  }}
                />
              ))}
            </Box>

            {/* Property Details */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3, color: '#1f2937' }}>
              Additional Details
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ flex: '1 1 200px' }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>Facing</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{property.facing}</Typography>
              </Box>
              <Box sx={{ flex: '1 1 200px' }}>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 500 }}>Parking</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{property.parking}</Typography>
              </Box>
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ p: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, color: '#1f2937' }}>
              Nearby Places
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
              {property.nearbyPlaces.map((place, index) => (
                <Paper key={index} elevation={1} sx={{ p: 3, flex: '1 1 250px', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: '#1f2937' }}>
                    {place.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280', mb: 2 }}>
                    {place.type}
                  </Typography>
                  <Chip
                    label={place.distance}
                    size="small"
                    sx={{ backgroundColor: '#e0f2fe', color: '#0277bd', fontWeight: 'bold' }}
                  />
                </Paper>
              ))}
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Box sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, color: '#1f2937' }}>
              Floor Plan
            </Typography>
            <Card sx={{ maxWidth: 800, mx: 'auto', borderRadius: 2 }}>
              <CardMedia
                component="img"
                image={property.floorPlan}
                alt="Floor Plan"
                sx={{ cursor: 'pointer', '&:hover': { opacity: 0.9 } }}
                onClick={() => window.open(property.floorPlan, '_blank')}
              />
            </Card>
            <Typography variant="body2" sx={{ color: '#6b7280', mt: 2 }}>
              Click to view full size
            </Typography>
          </Box>
        </TabPanel>
      </Paper>

      {/* Image Dialog */}
      <Dialog
        open={imageDialogOpen}
        onClose={() => setImageDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Property Images</Typography>
          <IconButton onClick={() => setImageDialogOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ position: 'relative' }}>
            <CardMedia
              component="img"
              image={property.images[currentImageIndex]}
              alt={`${property.title} ${currentImageIndex + 1}`}
              sx={{ width: '100%', maxHeight: '80vh', objectFit: 'contain' }}
            />
            {property.images.length > 1 && (
              <>
                <IconButton
                  onClick={prevImage}
                  sx={{
                    position: 'absolute',
                    left: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                  }}
                >
                  <ArrowBackIos />
                </IconButton>
                <IconButton
                  onClick={nextImage}
                  sx={{
                    position: 'absolute',
                    right: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                  }}
                >
                  <ArrowForwardIos />
                </IconButton>
              </>
            )}
            <Box
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                backgroundColor: 'rgba(0,0,0,0.6)',
                color: 'white',
                px: 2,
                py: 1,
                borderRadius: 1,
              }}
            >
              {currentImageIndex + 1} / {property.images.length}
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default PropertyDetails;
