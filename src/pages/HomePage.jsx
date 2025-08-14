
import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, MapPin, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const { toast } = useToast();

    const showToast = () => {
        toast({
            title: "🚧 Feature In Progress",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            duration: 3000,
        });
    };

    const featuredListings = [
        { id: 1, title: "Modern Apartment near UZ", location: "Mount Pleasant, Harare", price: 350, image_desc: "A modern apartment building exterior" },
        { id: 2, title: "Cozy Room in Avondale", location: "Avondale, Harare", price: 200, image_desc: "A cozy bedroom with a desk and chair" },
        { id: 3, title: "NUST Off-Campus Flat", location: "Bulawayo CBD", price: 280, image_desc: "Exterior of a flat in a city" }
    ];

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <>
            <Helmet>
                <title>Campus Key Zimbabwe - Student Accommodation</title>
                <meta name="description" content="Find the best student accommodation in Zimbabwe. Search for rooms, flats, and houses near your university campus." />
                <meta property="og:title" content="Campus Key Zimbabwe - Student Accommodation" />
                <meta property="og:description" content="Find the best student accommodation in Zimbabwe. Search for rooms, flats, and houses near your university campus." />
            </Helmet>
            
            <div className="relative text-white overflow-hidden">
                <div className={`absolute inset-0 bg-campus-blue bg-opacity-80 bg-blend-multiply`}></div>
                <div className={`absolute inset-0 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop')] -z-10`}></div>
                <div className="container relative z-10 py-24 sm:py-32 text-center">
                    <motion.h1 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-6xl font-extrabold tracking-tight"
                    >
                        Find Your Perfect Student Home
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-4 max-w-2xl mx-auto text-lg text-blue-100"
                    >
                        The #1 platform for student accommodation across Zimbabwe.
                    </motion.p>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-8 max-w-xl mx-auto"
                    >
                        <div className="flex flex-col sm:flex-row gap-2 bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <Input
                                type="text"
                                placeholder="Search by university or suburb..."
                                className="flex-grow bg-white/80 text-gray-800 placeholder:text-gray-500 border-0 focus-visible:ring-2 focus-visible:ring-campus-green"
                            />
                            <Button onClick={showToast} size="lg" className="bg-campus-green hover:bg-campus-green/90 text-white w-full sm:w-auto">
                                <Search className="mr-2 h-5 w-5" /> Search
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <section className="py-16 sm:py-24">
                <div className="container">
                    <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                        <h2 className="text-3xl font-bold text-center">Featured Listings</h2>
                        <p className="mt-2 text-center text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                            Handpicked properties offering the best value and comfort for students.
                        </p>
                    </motion.div>

                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {featuredListings.map((listing, index) => (
                            <motion.div key={listing.id} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                                <Card className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                                    <CardHeader className="p-0">
                                        <div className="aspect-video">
                                            {listing.id === 1 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                            {listing.id === 2 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                            {listing.id === 3 && <img  className="w-full h-full object-cover" alt={listing.image_desc} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />}
                                        </div>
                                    </CardHeader>
                                    <CardContent className="p-4">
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
                                        <Button asChild variant="ghost" className="text-campus-green hover:text-campus-green">
                                            <Link to="/listings" onClick={showToast}>View Details <ChevronRight className="h-4 w-4 ml-1" /></Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button asChild size="lg" className="bg-campus-blue hover:bg-campus-blue/90 text-white">
                            <Link to="/listings">
                                View All Listings
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
