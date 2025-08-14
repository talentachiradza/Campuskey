
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, MapPin, Phone, MessageCircle, Heart, Share2, 
  Wifi, Car, Shield, Users, Home, Calendar, DollarSign, User,
  CheckCircle, AlertCircle, Camera
} from 'lucide-react';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';

const ListingDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Mock listing data (in production, this would be fetched from an API)
  const listing = {
    id: parseInt(id),
    title: "Modern Studio Apartment",
    location: "Near UZ Campus",
    price: 200,
    rating: 4.8,
    reviews: 24,
    images: [
      "Modern studio apartment with contemporary furnishings and large windows",
      "Spacious living area with comfortable seating and study desk",
      "Fully equipped kitchen with modern appliances",
      "Clean bathroom with shower and modern fixtures",
      "Bedroom area with comfortable bed and storage space"
    ],
    propertyType: "Studio Apartment",
    amenities: ["wifi", "parking", "security", "kitchen", "laundry"],
    landlord: {
      name: "John Mukamuri",
      phone: "+263 77 123 4567",
      rating: 4.9,
      properties: 12,
      verified: true,
      responseTime: "Usually responds within 2 hours"
    },
    description: "Beautiful modern studio apartment perfect for students. Located just 0.5km from the University of Zimbabwe campus, this fully furnished unit offers everything you need for comfortable student living. The apartment features high-speed WiFi, secure parking, 24/7 security, and a fully equipped kitchen. The building is well-maintained with excellent security measures and a friendly community of students.",
    distance: "0.5km from UZ",
    address: "123 University Avenue, Mount Pleasant, Harare",
    features: [
      "Fully furnished",
      "High-speed WiFi included",
      "24/7 security",
      "Secure parking space",
      "Shared laundry facilities",
      "Study area with desk",
      "Air conditioning",
      "Water and electricity included"
    ],
    rules: [
      "No smoking inside the apartment",
      "No pets allowed",
      "Quiet hours: 10 PM - 7 AM",
      "Maximum 2 guests at a time",
      "Monthly rent due by 5th of each month"
    ],
    nearbyPlaces: [
      { name: "University of Zimbabwe", distance: "0.5km", type: "University" },
      { name: "Avondale Shopping Centre", distance: "1.2km", type: "Shopping" },
      { name: "Borrowdale Village", distance: "2.1km", type: "Shopping" },
      { name: "Parirenyatwa Hospital", distance: "1.8km", type: "Hospital" },
      { name: "Harare Sports Club", distance: "3.2km", type: "Recreation" }
    ],
    availability: "Available from January 2024",
    deposit: "$200 (1 month rent)",
    leaseTerm: "Minimum 6 months",
    utilities: "Water and electricity included"
  };

  const amenityIcons = {
    wifi: Wifi,
    parking: Car,
    security: Shield,
    kitchen: Home,
    laundry: Users
  };

  const amenityLabels = {
    wifi: 'WiFi',
    parking: 'Parking',
    security: 'Security',
    kitchen: 'Kitchen',
    laundry: 'Laundry'
  };

  const handleContactLandlord = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "Direct landlord contact will be available soon! 🚀",
    });
  };

  const handleWhatsAppContact = () => {
    const phoneNumber = listing.landlord.phone.replace(/\D/g, '');
    const message = `Hi! I'm interested in your property: ${listing.title} at ${listing.location}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleApplyForAccommodation = () => {
    navigate(`/apply/${listing.id}`);
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    toast({
      title: isFavorited ? "Removed from favorites" : "Added to favorites",
      description: isFavorited ? "Property removed from your favorites" : "Property saved to your favorites",
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `Check out this accommodation: ${listing.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Property link copied to clipboard",
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>{listing.title} - Campus Key Zimbabwe</title>
        <meta name="description" content={`${listing.title} in ${listing.location}. $${listing.price}/month. ${listing.description.substring(0, 150)}...`} />
        <meta property="og:title" content={`${listing.title} - Campus Key Zimbabwe`} />
        <meta property="og:description" content={`${listing.title} in ${listing.location}. $${listing.price}/month. ${listing.description.substring(0, 150)}...`} />
      </Helmet>

      <div className="min-h-screen">
        <Header />

        {/* Back Button */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Button
              variant="outline"
              onClick={() => navigate('/listings')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Listings
            </Button>
          </div>
        </div>

        {/* Image Gallery */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <div className="relative h-96 rounded-lg overflow-hidden">
                  <img  
                    className="w-full h-full object-cover"
                    alt={`${listing.title} - Main image`}
                   src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleFavorite}
                      className={`bg-white/90 ${isFavorited ? 'text-red-500' : 'text-gray-600'}`}
                    >
                      <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleShare}
                      className="bg-white/90 text-gray-600"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {listing.images.slice(1, 5).map((image, index) => (
                  <div
                    key={index}
                    className={`relative h-20 rounded-lg overflow-hidden cursor-pointer border-2 ${
                      selectedImageIndex === index + 1 ? 'border-blue-500' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImageIndex(index + 1)}
                  >
                    <img  
                      className="w-full h-full object-cover"
                      alt={`${listing.title} - Image ${index + 2}`}
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    {index === 3 && listing.images.length > 5 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          <Camera className="h-4 w-4 mr-1 inline" />
                          +{listing.images.length - 4} more
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Property Details */}
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Basic Info */}
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-2xl mb-2">{listing.title}</CardTitle>
                        <div className="flex items-center text-gray-600 mb-2">
                          <MapPin className="h-4 w-4 mr-1" />
                          {listing.location} • {listing.distance}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            <span className="font-semibold">{listing.rating}</span>
                            <span className="text-gray-600 ml-1">({listing.reviews} reviews)</span>
                          </div>
                          <Badge variant="outline">{listing.propertyType}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-blue-800">${listing.price}</div>
                        <div className="text-gray-600">per month</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{listing.description}</p>
                  </CardContent>
                </Card>

                {/* Amenities */}
                <Card>
                  <CardHeader>
                    <CardTitle>Amenities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {listing.amenities.map((amenity) => {
                        const Icon = amenityIcons[amenity];
                        return (
                          <div key={amenity} className="flex items-center gap-2">
                            <Icon className="h-5 w-5 text-green-600" />
                            <span>{amenityLabels[amenity]}</span>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Features */}
                <Card>
                  <CardHeader>
                    <CardTitle>Features & Inclusions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {listing.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* House Rules */}
                <Card>
                  <CardHeader>
                    <CardTitle>House Rules</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {listing.rules.map((rule, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5" />
                          <span>{rule}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Nearby Places */}
                <Card>
                  <CardHeader>
                    <CardTitle>Nearby Places</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {listing.nearbyPlaces.map((place, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div>
                            <span className="font-medium">{place.name}</span>
                            <Badge variant="outline" className="ml-2 text-xs">
                              {place.type}
                            </Badge>
                          </div>
                          <span className="text-gray-600">{place.distance}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Booking Card */}
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle className="text-center">Book This Property</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-800">${listing.price}</div>
                      <div className="text-gray-600">per month</div>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Availability:</span>
                        <span className="font-medium">{listing.availability}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Deposit:</span>
                        <span className="font-medium">{listing.deposit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Lease Term:</span>
                        <span className="font-medium">{listing.leaseTerm}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Utilities:</span>
                        <span className="font-medium">{listing.utilities}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-blue-800 hover:bg-blue-900"
                        onClick={handleApplyForAccommodation}
                      >
                        Apply for This Property
                      </Button>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant="outline"
                          onClick={handleContactLandlord}
                          className="flex items-center gap-1"
                        >
                          <Phone className="h-4 w-4" />
                          Call
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={handleWhatsAppContact}
                          className="flex items-center gap-1 text-green-600 border-green-600 hover:bg-green-600 hover:text-white"
                        >
                          <MessageCircle className="h-4 w-4" />
                          WhatsApp
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Landlord Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Landlord Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-semibold flex items-center gap-2">
                            {listing.landlord.name}
                            {listing.landlord.verified && (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                          <div className="text-sm text-gray-600">
                            {listing.landlord.responseTime}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-600">Rating</div>
                          <div className="font-semibold flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            {listing.landlord.rating}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-600">Properties</div>
                          <div className="font-semibold">{listing.landlord.properties}</div>
                        </div>
                      </div>

                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => toast({
                          title: "🚧 Feature Coming Soon!",
                          description: "Landlord profiles will be available soon! 🚀",
                        })}
                      >
                        View Landlord Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Safety Notice */}
                <Card className="border-orange-200 bg-orange-50">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-2">
                      <Shield className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-orange-800 mb-1">Safety First</div>
                        <div className="text-sm text-orange-700">
                          Always verify property details in person before making any payments. 
                          Campus Key Zimbabwe verifies all listings, but we recommend viewing 
                          the property before committing.
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ListingDetailPage;
