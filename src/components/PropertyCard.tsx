"use client";

import React from "react";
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
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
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
  ExpandMore,
} from "@mui/icons-material";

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
      phone?: string;
    };
    isLiked?: boolean;
  };
  onLike?: (propertyId: string) => void;
  onContact?: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onLike,
  onContact,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [expanded, setExpanded] = React.useState(false);

  const amenityIcons: { [key: string]: React.ReactElement } = {
    Parking: <DirectionsCar fontSize="small" />,
    Wifi: <Wifi fontSize="small" />,
    Gym: <FitnessCenter fontSize="small" />,
    Security: <Security fontSize="small" />,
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

  return (
    <Box sx={{ width: 160, height: 280 }}>
      <Card
        sx={{
          width: "100%",
          height: "100%",
          borderRadius: 2,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            transform: "translateY(-2px)",
          },
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Image Section with Gallery */}
        <Box sx={{ position: "relative", height: 90, overflow: "hidden" }}>
          <CardMedia
            component="img"
            height="90"
            image={
              property.images[currentImageIndex] || "/api/placeholder/160/90"
            }
            alt={property.title}
            sx={{
              objectFit: "cover",
              width: "100%",
              height: "100%",
            }}
          />

          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <IconButton
                onClick={prevImage}
                sx={{
                  position: "absolute",
                  left: 4,
                  top: "50%",
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(0,0,0,0.5)",
                  color: "white",
                  "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
                  width: 16,
                  height: 16,
                }}
              >
                <Typography sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                  ‹
                </Typography>
              </IconButton>
              <IconButton
                onClick={nextImage}
                sx={{
                  position: "absolute",
                  right: 4,
                  top: "50%",
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(0,0,0,0.5)",
                  color: "white",
                  "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
                  width: 16,
                  height: 16,
                }}
              >
                <Typography sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                  ›
                </Typography>
              </IconButton>
            </>
          )}

          {/* Image Indicators */}
          {property.images.length > 1 && (
            <Box
              sx={{
                position: "absolute",
                bottom: 2,
                right: 2,
                backgroundColor: "rgba(0,0,0,0.6)",
                color: "white",
                px: 0.5,
                py: 0.25,
                borderRadius: 0.5,
                fontSize: "0.5rem",
              }}
            >
              {currentImageIndex + 1}/{property.images.length}
            </Box>
          )}

          {/* Like Button */}
          <IconButton
            onClick={handleLike}
            sx={{
              position: "absolute",
              top: 4,
              right: 4,
              backgroundColor: "rgba(255,255,255,0.9)",
              "&:hover": { backgroundColor: "rgba(255,255,255,1)" },
              width: 20,
              height: 20,
              minWidth: 20,
            }}
          >
            {property.isLiked ? (
              <Favorite sx={{ color: "#ef4444", fontSize: "0.75rem" }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: "0.75rem" }} />
            )}
          </IconButton>

          {/* Price Badge */}
          <Box
            sx={{
              position: "absolute",
              bottom: 4,
              left: 4,
              backgroundColor: "#2563eb",
              color: "white",
              px: 0.75,
              py: 0.25,
              borderRadius: 0.5,
              fontWeight: "bold",
            }}
          >
            <Typography variant="h6" sx={{ fontSize: "0.6rem" }}>
              ₹{(property.price / 1000).toFixed(0)}k
            </Typography>
          </Box>
        </Box>

        <CardContent
          sx={{
            p: 0.75,
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Location - Most Important */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
            <LocationOn
              sx={{ fontSize: "0.75rem", mr: 0.25, color: "#2563eb" }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: "0.65rem",
                color: "#1f2937",
              }}
            >
              {property.location}
            </Typography>
          </Box>

          {/* Property Title */}
          <Typography
            variant="body1"
            sx={{
              mb: 0.75,
              color: "#64748b",
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              lineHeight: 1.2,
              fontSize: "0.55rem",
            }}
          >
            {property.bhk} • {property.area} • {property.furnishing}
          </Typography>

          {/* Availability Status - Prominent */}
          <Box sx={{ mb: 0.75 }}>
            <Chip
              label={
                property.availability === "Immediate" ? "Available" : "Soon"
              }
              size="small"
              sx={{
                backgroundColor:
                  property.availability === "Immediate" ? "#dcfce7" : "#fef3c7",
                color:
                  property.availability === "Immediate" ? "#166534" : "#92400e",
                fontWeight: 500,
                fontSize: "0.5rem",
                height: "16px",
                "& .MuiChip-label": { px: 0.5 },
              }}
            />
          </Box>

          {/* <Divider sx={{ my: 0.5 }} /> */}

          {/* Spacer to push contact section to bottom */}
          {/* <Box sx={{ flexGrow: 1 }} /> */}

          {/* Contact Section - Minimalistic */}
          <Box
            sx={{
              background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
              borderRadius: 1.5,
              p: 1,
              border: "1px solid rgba(148, 163, 184, 0.1)",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transition: "all 0.2s ease",
              "&:hover": {
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                transform: "translateY(-1px)",
              },
            }}
          >
            {" "}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {" "}
              <Avatar
                sx={{
                  width: 16,
                  height: 16,
                  fontSize: "0.4rem",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                {" "}
                {property.owner.name.charAt(0).toUpperCase()}{" "}
              </Avatar>{" "}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                {" "}
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.5rem",
                    color: "#1e293b",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    lineHeight: 1.2,
                  }}
                >
                  {" "}
                  {property.owner.name}{" "}
                </Typography>{" "}
                {property.owner.verified && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.25,
                      mt: 0.25,
                    }}
                  >
                    {" "}
                    <Verified
                      sx={{ fontSize: "0.4rem", color: "#10b981" }}
                    />{" "}
                    <Typography
                      sx={{
                        fontSize: "0.35rem",
                        color: "#10b981",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: 0.5,
                      }}
                    >
                      {" "}
                      Verified{" "}
                    </Typography>{" "}
                  </Box>
                )}{" "}
              </Box>{" "}
            </Box>{" "}
            <Box sx={{ display: "flex", gap: 0.5 }}>
              {" "}
              <IconButton
                size="small"
                onClick={handleContact}
                sx={{
                  background:
                    "linear-gradient(135deg, #25d366 0%, #22c55e 100%)",
                  color: "white",
                  width: 22,
                  height: 22,
                  minWidth: 22,
                  boxShadow: "0 2px 4px rgba(37, 211, 102, 0.3)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                    transform: "scale(1.05)",
                    boxShadow: "0 4px 8px rgba(37, 211, 102, 0.4)",
                  },
                }}
              >
                {" "}
                <WhatsApp sx={{ fontSize: "0.75rem" }} />{" "}
              </IconButton>{" "}
              <IconButton
                size="small"
                onClick={handleContact}
                sx={{
                  background:
                    "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                  color: "white",
                  width: 22,
                  height: 22,
                  minWidth: 22,
                  boxShadow: "0 2px 4px rgba(59, 130, 246, 0.3)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
                    transform: "scale(1.05)",
                    boxShadow: "0 4px 8px rgba(59, 130, 246, 0.4)",
                  },
                }}
              >
                {" "}
                <Phone sx={{ fontSize: "0.75rem" }} />{" "}
              </IconButton>{" "}
            </Box>{" "}
          </Box>
          {/* Amenities Section */}
          <Box sx={{ mt: 1 }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.45rem",
                fontWeight: 600,
                color: "#6b7280",
                mb: 0.5,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Amenities
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 0.5,
                alignItems: "center",
              }}
            >
              {property.amenities.slice(0, 4).map((amenity, index) => (
                <Chip
                  key={index}
                  icon={amenityIcons[amenity] || <Home fontSize="small" />}
                  label={amenity}
                  size="small"
                  sx={{
                    height: "18px",
                    fontSize: "0.4rem",
                    fontWeight: 500,
                    backgroundColor: "#f1f5f9",
                    color: "#475569",
                    border: "1px solid #e2e8f0",
                    "& .MuiChip-icon": {
                      fontSize: "0.6rem",
                      color: "#64748b",
                      marginLeft: "4px",
                    },
                    "& .MuiChip-label": {
                      px: 0.5,
                    },
                    "&:hover": {
                      backgroundColor: "#e2e8f0",
                      borderColor: "#cbd5e1",
                    },
                  }}
                />
              ))}
              {property.amenities.length > 4 && (
                <Chip
                  label={`+${property.amenities.length - 4}`}
                  size="small"
                  sx={{
                    height: "18px",
                    fontSize: "0.4rem",
                    fontWeight: 600,
                    backgroundColor: "#dbeafe",
                    color: "#1e40af",
                    border: "1px solid #bfdbfe",
                    "& .MuiChip-label": {
                      px: 0.5,
                    },
                  }}
                />
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PropertyCard;
