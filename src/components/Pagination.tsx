import React from 'react';
import { Box, Button, Typography, IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight, FirstPage, LastPage } from '@mui/icons-material';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalProperties: number;
  limit: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalProperties,
  limit
}) => {
  // Calculate the range of properties being shown
  const startItem = (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalProperties);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than or equal to max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages with ellipsis logic
      if (currentPage <= 3) {
        // Show first 3 pages + ellipsis + last page
        for (let i = 1; i <= 3; i++) {
          pages.push(i);
        }
        if (totalPages > 4) {
          pages.push('...');
          pages.push(totalPages);
        }
      } else if (currentPage >= totalPages - 2) {
        // Show first page + ellipsis + last 3 pages
        pages.push(1);
        if (totalPages > 4) {
          pages.push('...');
        }
        for (let i = totalPages - 2; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show first page + ellipsis + current-1, current, current+1 + ellipsis + last page
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      gap: 2, 
      mt: 4 
    }}>
      {/* Properties count info */}
      <Typography variant="body2" sx={{ color: '#6b7280' }}>
        Showing {startItem}-{endItem} of {totalProperties} properties
      </Typography>

      {/* Pagination controls */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {/* First page button */}
        <IconButton
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          size="small"
          sx={{ 
            color: currentPage === 1 ? '#d1d5db' : '#374151',
            '&:hover': { backgroundColor: '#f3f4f6' }
          }}
        >
          <FirstPage />
        </IconButton>

        {/* Previous page button */}
        <IconButton
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          size="small"
          sx={{ 
            color: currentPage === 1 ? '#d1d5db' : '#374151',
            '&:hover': { backgroundColor: '#f3f4f6' }
          }}
        >
          <ChevronLeft />
        </IconButton>

        {/* Page number buttons */}
        {pageNumbers.map((page, index) => (
          <React.Fragment key={index}>
            {page === '...' ? (
              <Typography 
                variant="body2" 
                sx={{ 
                  px: 1, 
                  color: '#6b7280',
                  minWidth: '32px',
                  textAlign: 'center'
                }}
              >
                ...
              </Typography>
            ) : (
              <Button
                variant={currentPage === page ? 'contained' : 'outlined'}
                onClick={() => onPageChange(page as number)}
                size="small"
                sx={{
                  minWidth: '32px',
                  height: '32px',
                  fontSize: '0.875rem',
                  backgroundColor: currentPage === page ? '#3b82f6' : 'transparent',
                  borderColor: currentPage === page ? '#3b82f6' : '#d1d5db',
                  color: currentPage === page ? 'white' : '#374151',
                  '&:hover': {
                    backgroundColor: currentPage === page ? '#2563eb' : '#f3f4f6',
                    borderColor: currentPage === page ? '#2563eb' : '#9ca3af'
                  }
                }}
              >
                {page}
              </Button>
            )}
          </React.Fragment>
        ))}

        {/* Next page button */}
        <IconButton
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          size="small"
          sx={{ 
            color: currentPage === totalPages ? '#d1d5db' : '#374151',
            '&:hover': { backgroundColor: '#f3f4f6' }
          }}
        >
          <ChevronRight />
        </IconButton>

        {/* Last page button */}
        <IconButton
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          size="small"
          sx={{ 
            color: currentPage === totalPages ? '#d1d5db' : '#374151',
            '&:hover': { backgroundColor: '#f3f4f6' }
          }}
        >
          <LastPage />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Pagination;
