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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormControlLabel,
  FormGroup
} from '@mui/material';
import { ExpandMore, FilterList, Clear } from '@mui/icons-material';

interface FilterState {
  propertyType: string;
  bhkType: string[];
  priceRange: number[];
  furnishing: string;
  amenities: string[];
  availability: string;
}

const FilterBar: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    propertyType: '',
    bhkType: [],
    priceRange: [5000, 50000],
    furnishing: '',
    amenities: [],
    availability: ''
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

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
    // Add filter application logic here
  };

  return (
    <Box sx={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', py: 2 }}>
      <Container maxWidth="lg">
        {/* Quick Filters */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 2, 
            alignItems: 'center',
            '& > *': { minWidth: { xs: '100%', sm: '200px', md: '180px' } }
          }}>
            {/* Property Type */}
            <Box sx={{ flex: 1 }}>
              <FormControl fullWidth size="small">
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
            </Box>

            {/* BHK Type */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ mb: 1, color: '#64748b' }}>
                BHK Type
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {bhkOptions.slice(0, 3).map((bhk) => (
                  <Chip
                    key={bhk}
                    label={bhk}
                    size="small"
                    clickable
                    color={filters.bhkType.includes(bhk) ? 'primary' : 'default'}
                    onClick={() => handleBhkChange(bhk)}
                  />
                ))}
              </Box>
            </Box>

            {/* Price Range */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ mb: 1, color: '#64748b' }}>
                Price Range
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                ₹{filters.priceRange[0].toLocaleString()} - ₹{filters.priceRange[1].toLocaleString()}
              </Typography>
              <Slider
                value={filters.priceRange}
                onChange={handlePriceChange}
                valueLabelDisplay="auto"
                min={1000}
                max={100000}
                step={1000}
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>

            {/* Furnishing */}
            <Box sx={{ flex: 1 }}>
              <FormControl fullWidth size="small">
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
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 1, flexDirection: { xs: 'column', sm: 'row' } }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<FilterList />}
                onClick={() => setShowAdvanced(!showAdvanced)}
                sx={{ textTransform: 'none' }}
              >
                More Filters
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<Clear />}
                onClick={clearFilters}
                sx={{ textTransform: 'none' }}
              >
                Clear
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Advanced Filters */}
        {showAdvanced && (
          <Accordion expanded={showAdvanced} sx={{ boxShadow: 'none', border: '1px solid #e2e8f0' }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                Advanced Filters
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                  {/* All BHK Options */}
                  <Box sx={{ flex: 1, minWidth: '300px' }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 500 }}>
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

                  {/* Amenities */}
                  <Box sx={{ flex: 1, minWidth: '300px' }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 500 }}>
                      Amenities
                    </Typography>
                    <FormGroup>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                        {amenitiesOptions.map((amenity) => (
                          <FormControlLabel
                            key={amenity}
                            control={
                              <Checkbox
                                size="small"
                                checked={filters.amenities.includes(amenity)}
                                onChange={() => handleAmenityChange(amenity)}
                              />
                            }
                            label={amenity}
                            sx={{ minWidth: '50%' }}
                          />
                        ))}
                      </Box>
                    </FormGroup>
                  </Box>
                </Box>

                {/* Availability */}
                <Box sx={{ maxWidth: '300px' }}>
                  <FormControl fullWidth>
                    <InputLabel>Availability</InputLabel>
                    <Select
                      value={filters.availability}
                      label="Availability"
                      onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
                    >
                      {availabilityOptions.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                {/* Apply Button */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => setShowAdvanced(false)}
                    sx={{ textTransform: 'none' }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    onClick={applyFilters}
                    sx={{ 
                      backgroundColor: '#2563eb',
                      textTransform: 'none',
                      px: 4,
                      '&:hover': { backgroundColor: '#1d4ed8' }
                    }}
                  >
                    Apply Filters
                  </Button>
                </Box>
              </Box>
            </AccordionDetails>
          </Accordion>
        )}

        {/* Active Filters Display */}
        {(filters.propertyType || filters.bhkType.length > 0 || filters.furnishing || filters.amenities.length > 0) && (
          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#64748b', mr: 1 }}>
              Active Filters:
            </Typography>
            {filters.propertyType && (
              <Chip
                label={filters.propertyType}
                size="small"
                onDelete={() => handlePropertyTypeChange('')}
                color="primary"
                variant="outlined"
              />
            )}
            {filters.bhkType.map((bhk) => (
              <Chip
                key={bhk}
                label={bhk}
                size="small"
                onDelete={() => handleBhkChange(bhk)}
                color="primary"
                variant="outlined"
              />
            ))}
            {filters.furnishing && (
              <Chip
                label={filters.furnishing}
                size="small"
                onDelete={() => setFilters(prev => ({ ...prev, furnishing: '' }))}
                color="primary"
                variant="outlined"
              />
            )}
            {filters.amenities.map((amenity) => (
              <Chip
                key={amenity}
                label={amenity}
                size="small"
                onDelete={() => handleAmenityChange(amenity)}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FilterBar;
