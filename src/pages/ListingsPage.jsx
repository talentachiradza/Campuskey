
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { MapPin, Star, Search, Filter } from 'lucide-react';

const ListingsPage = () => {
    const { toast } = useToast();
    const showToast = () => {
        toast({
            title: "🚧 Feature In Progress",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            duration: 3000,
        });
    };

    const listings = [
        { id: 1, title: "Modern Apartment near UZ", location: "Mount Pleasant, Harare", price: 350, image_desc: "A modern apartment building exterior" },
        { id: 2, title: "Cozy Room in Avondale", location: "Avondale, Harare", price: 200, image_desc: "A cozy bedroom with a desk and chair" },
        { id: 3, title: "NUST Off-Campus Flat", location: "Bulawayo CBD", price: 280, image_desc: "Exterior of a flat in a city" },
        { id: 4, title: "Shared House in Burnside", location: "Burnside, Bulawayo", price: 150, image_desc: "A suburban house with a green lawn" },
        { id: 5, title: "MSU Zvishavane Cottage", location: "Zvishavane", price: 180, image_desc: "A small cottage with a garden" },
        { id: 6, title: "City Centre Studio", location: "Harare CBD", price: 400, image_desc: "A studio apartment interior" },
    ];
    
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
          opacity: 1,
          y: 0,
          transition: {
            delay: i * 0.1,
            duration: 0.6
          }
        })
    };

    return (
        <>
            <Helmet>
                <title>Accommodation Listings - Campus Key Zimbabwe</title>
                <meta name="description" content="Browse all available student accommodation listings. Filter by location, price, and more to find your perfect home." />
                <meta property="og:title" content="Accommodation Listings - Campus Key Zimbabwe" />
                <meta property="og:description" content="Browse all available student accommodation listings." />
            </Helmet>

            <div className="container py-8 sm:py-12">
                <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold">Find Your Next Home</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Browse through our verified listings to find the perfect place.</p>
                </motion.div>

                <motion.div initial="hidden" animate="visible" variants={fadeIn} custom={1} className="sticky top-16 z-40 bg-background/80 backdrop-blur-sm py-4 my-8 border-b">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input placeholder="Search by location or university..." className="pl-10" />
                        </div>
                        <Button onClick={showToast} variant="outline" className="flex items-center gap-2 w-full md:w-auto">
                            <Filter className="h-4 w-4" />
                            Filters
                        </Button>
                         <Button onClick={showToast} className="bg-campus-green hover:bg-campus-green/90 text-white w-full md:w-auto">
                            Search
                        </Button>
                    </div>
                </motion.div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {listings.map((listing, i) => (
                        <motion.div key={listing.id} custom={i} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                             <Card className="overflow-hidden h-full flex flex-col transition-all hover:shadow-xl hover:-translate-y-1">
                                <CardHeader className="p-0">
                                    <div className="aspect-video bg-gray-100 dark:bg-gray-800">
                                        {listing.id === 1 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        {listing.id === 2 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        {listing.id === 3 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        {listing.id === 4 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        {listing.id === 5 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        {listing.id === 6 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 flex-grow">
                                    <CardTitle className="text-lg">{listing.title}</CardTitle>
                                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
                                        <MapPin className="h-4 w-4 text-campus-blue" />
                                        <span>{listing.location}</span>
                                    </div>
                                    <div className="flex items-center gap-1 mt-2 text-yellow-500">
                                        <Star className="h-4 w-4 fill-current" />
                                        <Star className="h-4 w-4 fill-current" />
                                        <Star className="h-4 w-4 fill-current" />
                                        <Star className="h-4 w-4 fill-current" />
                                        <Star className="h-4 w-4 text-gray-300 fill-current" />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800">
                                    <p className="text-lg font-bold text-campus-blue">${listing.price}<span className="text-sm font-normal text-gray-500 dark:text-gray-400">/month</span></p>
                                    <Button onClick={showToast} size="sm" className="bg-campus-blue hover:bg-campus-blue/90 text-white">View</Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default ListingsPage;
