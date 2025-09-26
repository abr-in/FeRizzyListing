import { NextRequest, NextResponse } from 'next/server';

// Extended sample property data (same as in the main properties route)
const allProperties = [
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
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
    ],
    amenities: ['Parking', 'Gym', 'Security', 'Wifi', 'Swimming Pool', 'Club House', 'Lift', 'Power Backup'],
    availability: 'Immediate',
    owner: {
      name: 'Rajesh Kumar',
      verified: true,
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
    },
    isLiked: false,
    description: 'This beautiful 2BHK apartment in the heart of Bandra West offers modern living with all amenities. The property features spacious rooms, excellent ventilation, and is located in a prime area with easy access to shopping centers, restaurants, and public transportation.',
    nearbyPlaces: [
      { name: 'Bandra Station', distance: '0.5 km', type: 'Transport' },
      { name: 'Linking Road', distance: '0.8 km', type: 'Shopping' },
      { name: 'Lilavati Hospital', distance: '1.2 km', type: 'Healthcare' },
      { name: 'St. Andrews College', distance: '0.7 km', type: 'Education' }
    ],
    floorPlan: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    deposit: 90000,
    maintenanceCharges: 2500,
    availableFrom: '2024-01-15',
    propertyAge: '5 years',
    facing: 'North-East',
    parking: 'Covered parking for 1 car',
    furnished: {
      bedroom: ['Double bed', 'Wardrobe', 'AC', 'Study table'],
      livingRoom: ['Sofa set', 'TV unit', 'Dining table', 'AC'],
      kitchen: ['Modular kitchen', 'Refrigerator', 'Microwave', 'Gas stove'],
      bathroom: ['Geyser', 'Shower', 'Modern fittings']
    }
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
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
    ],
    amenities: ['Parking', 'Garden', 'Security', 'Power Backup', 'Wifi', 'Gym'],
    availability: 'Within 15 days',
    owner: {
      name: 'Priya Sharma',
      verified: true,
      phone: '+91 87654 32109',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
    },
    isLiked: true,
    description: 'A spacious 3BHK villa in the vibrant Koramangala area. Perfect for families looking for a comfortable living space with modern amenities and excellent connectivity to IT hubs.',
    nearbyPlaces: [
      { name: 'Forum Mall', distance: '1.0 km', type: 'Shopping' },
      { name: 'Koramangala Metro', distance: '0.8 km', type: 'Transport' },
      { name: 'Manipal Hospital', distance: '1.5 km', type: 'Healthcare' },
      { name: 'Christ University', distance: '2.0 km', type: 'Education' }
    ],
    floorPlan: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    deposit: 70000,
    maintenanceCharges: 3000,
    availableFrom: '2024-02-01',
    propertyAge: '3 years',
    facing: 'South',
    parking: 'Open parking for 2 cars',
    furnished: {
      bedroom: ['Beds in 2 rooms', 'Wardrobes', 'AC in master bedroom'],
      livingRoom: ['Basic furniture', 'TV point'],
      kitchen: ['Basic modular kitchen', 'Gas connection'],
      bathroom: ['Geyser', 'Basic fittings']
    }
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
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
    ],
    amenities: ['Parking', 'Gym', 'Wifi', 'Lift', 'Security', 'Power Backup'],
    availability: 'Immediate',
    owner: {
      name: 'Amit Singh',
      verified: false,
      phone: '+91 76543 21098',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    },
    isLiked: false,
    description: 'A modern 1BHK studio apartment perfect for working professionals in Cyber City. Fully furnished with all modern amenities and excellent connectivity to major IT companies.',
    nearbyPlaces: [
      { name: 'Cyber Hub', distance: '0.3 km', type: 'Business' },
      { name: 'Rapid Metro', distance: '0.5 km', type: 'Transport' },
      { name: 'Medanta Hospital', distance: '2.0 km', type: 'Healthcare' },
      { name: 'Ambience Mall', distance: '1.5 km', type: 'Shopping' }
    ],
    floorPlan: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    deposit: 50000,
    maintenanceCharges: 1500,
    availableFrom: '2024-01-01',
    propertyAge: '2 years',
    facing: 'East',
    parking: 'Covered parking for 1 car',
    furnished: {
      bedroom: ['Queen bed', 'Wardrobe', 'AC', 'Work desk'],
      livingRoom: ['Sofa', 'TV', 'Coffee table', 'AC'],
      kitchen: ['Fully equipped kitchen', 'Refrigerator', 'Microwave'],
      bathroom: ['Geyser', 'Modern fittings']
    }
  }
];

// Add more detailed data for remaining properties (simplified for brevity)
const getEnhancedProperty = (baseProperty: any) => ({
  ...baseProperty,
  description: `Beautiful ${baseProperty.bhk} property in ${baseProperty.location}. This well-maintained property offers comfortable living with modern amenities and excellent connectivity.`,
  nearbyPlaces: [
    { name: 'Local Market', distance: '0.5 km', type: 'Shopping' },
    { name: 'Metro Station', distance: '1.0 km', type: 'Transport' },
    { name: 'Hospital', distance: '1.5 km', type: 'Healthcare' },
    { name: 'School', distance: '0.8 km', type: 'Education' }
  ],
  floorPlan: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
  deposit: baseProperty.price * 2,
  maintenanceCharges: Math.floor(baseProperty.price * 0.05),
  availableFrom: '2024-01-15',
  propertyAge: '3-5 years',
  facing: 'North',
  parking: 'Available',
  furnished: {
    bedroom: ['Basic furniture available'],
    livingRoom: ['Basic setup'],
    kitchen: ['Modular kitchen'],
    bathroom: ['Standard fittings']
  },
  owner: {
    ...baseProperty.owner,
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
  }
});

// Enhance all properties with detailed information
const enhancedProperties = allProperties.map((property, index) => {
  if (index < 3) {
    return property; // Already detailed
  }
  return getEnhancedProperty(property);
});

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const propertyId = params.id;
    
    // Find the property by ID
    const property = enhancedProperties.find(p => p.id === propertyId);
    
    if (!property) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Property not found' 
        },
        { status: 404 }
      );
    }
    
    // Simulate API delay for realistic experience
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json({
      success: true,
      data: {
        property
      }
    });
  } catch (error) {
    console.error('Error fetching property details:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}
