'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Typography,
  Chip,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Paper,
  Divider,
  Fade,
  useTheme,
  Drawer,
  useMediaQuery
} from '@mui/material';
import { ExpandMore, FilterList, Clear, Search, Tune } from '@mui/icons-material';

interface FilterState {
  propertyType: string;
  bhkType: string[];
  priceRange: number[];
  furnishing: string;
  amenities: string[];
  availability: string;
}

const FilterBar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [filters, setFilters] = useState<FilterState>({
    propertyType: '',
    bhkType: [],
    priceRange: [5000, 50000],
    furnishing: '',
    amenities: [],
    availability: ''
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  const propertyTypes = ['Apartment', 'Villa', 'Studio', 'Penthouse', 'Duplex', 'Independent House'];
  const bhkOptions = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'];
  const furnishingOptions = ['Fully Furnished', 'Semi Furnished', 'Unfurnished'];
  const amenitiesOptions = [
    'Parking', 'Gym', 'Swimming Pool', 'Security', 'Power Backup', 
    'Lift', 'Garden', 'Club House', 'Children Play Area', 'Maintenance Staff'
  ];
  const availabilityOptions = ['Immediate', 'Within 15 days', 'Within 30 days', 'After 30 days'];

  const handlePropertyTypeChange = (value: string) => {
    setFilters(prev => ({ ...prev, propertyType: value }));
  };

  const handleBhkChange = (bhk: string) => {
    setFilters(prev => ({
      ...prev,
      bhkType: prev.bhkType.includes(bhk) 
        ? prev.bhkType.filter(b => b !== bhk)
        : [...prev.bhkType, bhk]
    }));
  };

  const handlePriceChange = (event: Event, newValue: number | number[]) => {
    setFilters(prev => ({ ...prev, priceRange: newValue as number[] }));
  };

  const handleAmenityChange = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const clearFilters = () => {
    setFilters({
      propertyType: '',
      bhkType: [],
      priceRange: [5000, 50000],
      furnishing: '',
      amenities: [],
      availability: ''
    });
  };

  const applyFilters = () => {
    console.log('Applied filters:', filters);
    setDrawerOpen(false);
  };

  const activeFiltersCount = [
    filters.propertyType,
    ...filters.bhkType,
    filters.furnishing,
    ...filters.amenities,
    filters.availability
  ].filter(Boolean).length;

  const renderAdvancedFilters = () => (
    <Box sx={{ 
      width: isMobile ? '100%' : 400, 
      p: 3,
      height: isMobile ? 'auto' : '100vh',
      overflow: 'auto'
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Advanced Filters
        </Typography>
        <Button 
          onClick={() => setDrawerOpen(false)} 
          sx={{ textTransform: 'none' }}
          variant="outlined"
          size="small"
        >
          Done
        </Button>
      </Box>
      
      <Divider sx={{ mb: 3 }} />

      {/* All BHK Options */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          BHK Configuration
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {bhkOptions.map((bhk) => (
            <Chip
              key={bhk}
              label={bhk}
              clickable
              color={filters.bhkType.includes(bhk) ? 'primary' : 'default'}
              onClick={() => handleBhkChange(bhk)}
            />
          ))}
        </Box>
      </Box>

      {/* Availability */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Availability
        </Typography>
        <FormControl fullWidth>
          <InputLabel>Select Availability</InputLabel>
          <Select
            value={filters.availability}
            label="Select Availability"
            onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
          >
            {availabilityOptions.map((option) => (
              <MenuItem key={option} value={option}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Amenities */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Amenities
        </Typography>
        <FormGroup>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', 
            gap: 1 
          }}>
            {amenitiesOptions.map((amenity) => (
              <FormControlLabel
                key={amenity}
                control={
                  <Checkbox
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                  />
                }
                label={amenity}
              />
            ))}
          </Box>
        </FormGroup>
      </Box>

      <Box sx={{ position: 'sticky', bottom: 0, left: 0, right: 0, p: 2, bgcolor: 'background.paper', borderTop: `1px solid ${theme.palette.divider}` }}>
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={applyFilters}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          Apply Filters
        </Button>
      </Box>
    </Box>
  );

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {/* Property Type */}
          <FormControl sx={{ minWidth: 180, flex: 1 }}>
            <InputLabel>Property Type</InputLabel>
            <Select
              value={filters.propertyType}
              label="Property Type"
              onChange={(e) => handlePropertyTypeChange(e.target.value)}
            >
              {propertyTypes.map((type) => (
                <MenuItem key={type} value={type}>{type}</MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Furnishing */}
          <FormControl sx={{ minWidth: 180, flex: 1 }}>
            <InputLabel>Furnishing</InputLabel>
            <Select
              value={filters.furnishing}
              label="Furnishing"
              onChange={(e) => setFilters(prev => ({ ...prev, furnishing: e.target.value }))}
            >
              {furnishingOptions.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Price Range */}
          <Box sx={{ flex: 2, minWidth: 240 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Price Range: ₹{filters.priceRange[0].toLocaleString()} - ₹{filters.priceRange[1].toLocaleString()}
            </Typography>
            <Slider
              value={filters.priceRange}
              onChange={handlePriceChange}
              valueLabelDisplay="auto"
              min={1000}
              max={100000}
              step={1000}
            />
          </Box>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<Tune />}
              onClick={() => {
                console.log('More Filters button clicked, isMobile:', isMobile);
                setDrawerOpen(true);
              }}
              sx={{ textTransform: 'none' }}
            >
              More Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </Button>
            <Button
              variant="text"
              onClick={clearFilters}
              sx={{ textTransform: 'none' }}
            >
              Clear
            </Button>
          </Box>
        </Box>
      </Container>
      <Drawer
        anchor={isMobile ? 'bottom' : 'right'}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            maxHeight: isMobile ? '80vh' : 'none',
            borderTopLeftRadius: isMobile ? 2 : 0,
            borderTopRightRadius: isMobile ? 2 : 0,
            width: isMobile ? '100%' : 400,
          }
        }}
        disableScrollLock={false}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
      >
        {renderAdvancedFilters()}
      </Drawer>
    </Paper>
  );
};

export default FilterBar;
