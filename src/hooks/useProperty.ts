import { useState, useEffect, useCallback } from 'react';

export interface DetailedProperty {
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
    verified: boolean;
    phone: string;
    avatar: string;
  };
  isLiked: boolean;
  description: string;
  nearbyPlaces: Array<{
    name: string;
    distance: string;
    type: string;
  }>;
  floorPlan: string;
  deposit: number;
  maintenanceCharges: number;
  availableFrom: string;
  propertyAge: string;
  facing: string;
  parking: string;
  furnished: {
    bedroom: string[];
    livingRoom: string[];
    kitchen: string[];
    bathroom: string[];
  };
}

export interface PropertyResponse {
  success: boolean;
  data: {
    property: DetailedProperty;
  };
  error?: string;
}

interface UsePropertyReturn {
  property: DetailedProperty | null;
  loading: boolean;
  error: string | null;
  fetchProperty: (id: string) => Promise<void>;
  updatePropertyLike: () => void;
}

export const useProperty = (propertyId?: string): UsePropertyReturn => {
  const [property, setProperty] = useState<DetailedProperty | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProperty = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/properties/${id}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Property not found');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PropertyResponse = await response.json();
      
      if (data.success && data.data.property) {
        setProperty(data.data.property);
      } else {
        throw new Error(data.error || 'Failed to fetch property details');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching property details:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePropertyLike = useCallback(() => {
    if (property) {
      setProperty(prev => 
        prev ? { ...prev, isLiked: !prev.isLiked } : null
      );
    }
  }, [property]);

  // Fetch property on initial load if propertyId is provided
  useEffect(() => {
    if (propertyId) {
      fetchProperty(propertyId);
    }
  }, [fetchProperty, propertyId]);

  return {
    property,
    loading,
    error,
    fetchProperty,
    updatePropertyLike
  };
};
