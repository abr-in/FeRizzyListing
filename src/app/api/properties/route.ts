import { NextRequest, NextResponse } from 'next/server';

// Extended sample property data for pagination testing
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
    title: 'Charming 2BHK Apartment in Pune',
    price: 28000,
    location: 'Kothrud, Pune',
    area: '900 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'],
    amenities: ['Parking', 'Security', 'Lift', 'Garden'],
    availability: 'Within 7 days',
    owner: {
      name: 'Meera Joshi',
      verified: true
    },
    isLiked: false
  },
  {
    id: '8',
    title: 'Spacious 3BHK House in Hyderabad',
    price: 32000,
    location: 'Hitech City, Hyderabad',
    area: '1100 sq ft',
    bhk: '3 BHK',
    bathrooms: 3,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'],
    amenities: ['Parking', 'Gym', 'Security', 'Swimming Pool', 'Club House'],
    availability: 'Immediate',
    owner: {
      name: 'Ravi Teja',
      verified: true
    },
    isLiked: false
  },
  {
    id: '9',
    title: 'Modern 1BHK Flat in Chennai',
    price: 22000,
    location: 'Anna Nagar, Chennai',
    area: '650 sq ft',
    bhk: '1 BHK',
    bathrooms: 1,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
    amenities: ['Parking', 'Security', 'Lift', 'Power Backup'],
    availability: 'Within 10 days',
    owner: {
      name: 'Lakshmi Narayanan',
      verified: true
    },
    isLiked: false
  },
  {
    id: '10',
    title: 'Luxury 4BHK Villa in Noida',
    price: 55000,
    location: 'Sector 62, Noida',
    area: '1600 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Gym', 'Swimming Pool', 'Security', 'Garden', 'Club House'],
    availability: 'Within 20 days',
    owner: {
      name: 'Rohit Gupta',
      verified: true
    },
    isLiked: false
  },
  {
    id: '11',
    title: 'Cozy 2BHK Apartment in Kolkata',
    price: 20000,
    location: 'Salt Lake, Kolkata',
    area: '800 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400'],
    amenities: ['Parking', 'Security', 'Lift'],
    availability: 'Immediate',
    owner: {
      name: 'Ananya Banerjee',
      verified: true
    },
    isLiked: false
  },
  {
    id: '12',
    title: 'Premium 3BHK Flat in Ahmedabad',
    price: 30000,
    location: 'Satellite, Ahmedabad',
    area: '1050 sq ft',
    bhk: '3 BHK',
    bathrooms: 3,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'],
    amenities: ['Parking', 'Gym', 'Security', 'Swimming Pool'],
    availability: 'Within 15 days',
    owner: {
      name: 'Kiran Patel',
      verified: true
    },
    isLiked: false
  },
  {
    id: '13',
    title: 'Elegant 1BHK Studio in Jaipur',
    price: 15000,
    location: 'Malviya Nagar, Jaipur',
    area: '500 sq ft',
    bhk: '1 BHK',
    bathrooms: 1,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'],
    amenities: ['Parking', 'Security'],
    availability: 'Immediate',
    owner: {
      name: 'Rajesh Sharma',
      verified: false
    },
    isLiked: false
  },
  {
    id: '14',
    title: 'Spacious 2BHK House in Chandigarh',
    price: 26000,
    location: 'Sector 34, Chandigarh',
    area: '950 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
    amenities: ['Parking', 'Garden', 'Security', 'Power Backup'],
    availability: 'Within 5 days',
    owner: {
      name: 'Simran Kaur',
      verified: true
    },
    isLiked: false
  },
  {
    id: '15',
    title: 'Modern 3BHK Apartment in Kochi',
    price: 27000,
    location: 'Marine Drive, Kochi',
    area: '1000 sq ft',
    bhk: '3 BHK',
    bathrooms: 3,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400'],
    amenities: ['Parking', 'Security', 'Lift', 'Sea View'],
    availability: 'Within 12 days',
    owner: {
      name: 'Arjun Nair',
      verified: true
    },
    isLiked: false
  },
  {
    id: '16',
    title: 'Luxury 4BHK Villa in Goa',
    price: 75000,
    location: 'Candolim, Goa',
    area: '2000 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Swimming Pool', 'Garden', 'Security', 'Beach Access'],
    availability: 'Immediate',
    owner: {
      name: 'Maria Fernandes',
      verified: true
    },
    isLiked: false
  },
  {
    id: '17',
    title: 'Comfortable 2BHK Flat in Indore',
    price: 18000,
    location: 'Vijay Nagar, Indore',
    area: '750 sq ft',
    bhk: '2 BHK',
    bathrooms: 2,
    furnishing: 'Semi Furnished',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'],
    amenities: ['Parking', 'Security', 'Lift'],
    availability: 'Within 8 days',
    owner: {
      name: 'Deepak Agarwal',
      verified: true
    },
    isLiked: false
  },
  {
    id: '18',
    title: 'Premium 3BHK Penthouse in Lucknow',
    price: 35000,
    location: 'Gomti Nagar, Lucknow',
    area: '1300 sq ft',
    bhk: '3 BHK',
    bathrooms: 3,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'],
    amenities: ['Parking', 'Gym', 'Security', 'Swimming Pool', 'Club House'],
    availability: 'Within 18 days',
    owner: {
      name: 'Sanjay Verma',
      verified: true
    },
    isLiked: false
  },
  {
    id: '19',
    title: 'Cozy 1BHK Apartment in Bhopal',
    price: 14000,
    location: 'MP Nagar, Bhopal',
    area: '550 sq ft',
    bhk: '1 BHK',
    bathrooms: 1,
    furnishing: 'Unfurnished',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
    amenities: ['Parking', 'Security'],
    availability: 'Immediate',
    owner: {
      name: 'Priya Jain',
      verified: false
    },
    isLiked: false
  },
  {
    id: '20',
    title: 'Spacious 4BHK House in Surat',
    price: 40000,
    location: 'Vesu, Surat',
    area: '1500 sq ft',
    bhk: '4 BHK',
    bathrooms: 4,
    furnishing: 'Fully Furnished',
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'],
    amenities: ['Parking', 'Garden', 'Security', 'Swimming Pool'],
    availability: 'Within 25 days',
    owner: {
      name: 'Harsh Patel',
      verified: true
    },
    isLiked: false
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    
    // Validate pagination parameters
    if (page < 1 || limit < 1 || limit > 50) {
      return NextResponse.json(
        { error: 'Invalid pagination parameters' },
        { status: 400 }
      );
    }

    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProperties = allProperties.slice(startIndex, endIndex);
    
    // Calculate total pages
    const totalProperties = allProperties.length;
    const totalPages = Math.ceil(totalProperties / limit);
    
    // Simulate API delay for realistic experience
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return NextResponse.json({
      success: true,
      data: {
        properties: paginatedProperties,
        pagination: {
          currentPage: page,
          totalPages,
          totalProperties,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
          limit
        }
      }
    });
  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
