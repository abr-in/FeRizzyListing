import { useState, useEffect, useCallback } from 'react';

export interface Property {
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
  };
  isLiked: boolean;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalProperties: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  limit: number;
}

export interface PropertiesResponse {
  success: boolean;
  data: {
    properties: Property[];
    pagination: PaginationInfo;
  };
}

interface UsePropertiesReturn {
  properties: Property[];
  pagination: PaginationInfo | null;
  loading: boolean;
  error: string | null;
  fetchProperties: (page?: number) => Promise<void>;
  updatePropertyLike: (propertyId: string) => void;
}

export const useProperties = (initialPage: number = 1, limit: number = 12): UsePropertiesReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProperties = useCallback(async (page: number = initialPage) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/properties?page=${page}&limit=${limit}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: PropertiesResponse = await response.json();
      
      if (data.success) {
        setProperties(data.data.properties);
        setPagination(data.data.pagination);
      } else {
        throw new Error('Failed to fetch properties');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  }, [initialPage, limit]);

  const updatePropertyLike = useCallback((propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, isLiked: !property.isLiked }
          : property
      )
    );
  }, []);

  // Fetch properties on initial load
  useEffect(() => {
    fetchProperties(initialPage);
  }, [fetchProperties, initialPage]);

  return {
    properties,
    pagination,
    loading,
    error,
    fetchProperties,
    updatePropertyLike
  };
};
