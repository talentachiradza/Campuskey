
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Target, Eye, ShieldCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const AboutPage = () => {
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

  const values = [
    { icon: <Users className="h-8 w-8 text-campus-blue" />, title: 'Student-Centric', description: 'Our platform is built with students\' needs at its core, ensuring a seamless and supportive experience.' },
    { icon: <ShieldCheck className="h-8 w-8 text-campus-blue" />, title: 'Trust & Safety', description: 'We verify landlords and properties to create a secure environment for all users on our platform.' },
    { icon: <Eye className="h-8 w-8 text-campus-blue" />, title: 'Transparency', description: 'Clear, honest listings and straightforward processes. No hidden fees, no surprises.' },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Campus Key Zimbabwe</title>
        <meta name="description" content="Learn about Campus Key Zimbabwe's mission to simplify student accommodation searches and our vision for the future." />
        <meta property="og:title" content="About Us - Campus Key Zimbabwe" />
        <meta property="og:description" content="Learn about our mission to simplify student accommodation searches." />
      </Helmet>
      
      <div className="bg-gray-50 dark:bg-gray-900">
        <div className="container py-16 sm:py-24 text-center">
          <motion.h1 variants={fadeIn} initial="hidden" animate="visible" custom={0} className="text-4xl md:text-5xl font-extrabold text-campus-blue">
            Simplifying Student Living
          </motion.h1>
          <motion.p variants={fadeIn} initial="hidden" animate="visible" custom={1} className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Campus Key Zimbabwe was born from a simple idea: finding student housing should be easy, safe, and stress-free. We connect students with trusted landlords, making the search for the perfect off-campus home simpler than ever.
          </motion.p>
        </div>
      </div>
      
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-campus-blue/10 rounded-full">
                    <Target className="h-8 w-8 text-campus-blue" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Our Mission</h2>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">To be the most trusted and comprehensive platform for student accommodation in Zimbabwe, empowering students to find safe and suitable housing with ease.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-campus-blue/10 rounded-full">
                    <Eye className="h-8 w-8 text-campus-blue" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Our Vision</h2>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">To create a vibrant community where students, landlords, and agents can connect, fostering a positive and supportive ecosystem for student living nationwide.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <img  className="rounded-lg shadow-xl w-full h-auto object-cover aspect-video" alt="A group of diverse students laughing together" src="https://images.unsplash.com/photo-1523240795612-9a054b0db644" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container">
          <motion.h2 variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-3xl font-bold text-center">Why Choose Us?</motion.h2>
          <motion.p variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} className="mt-2 text-center text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            We are committed to providing a reliable service built on core values.
          </motion.p>
          <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <motion.div key={value.title} custom={i + 2} variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <Card className="text-center h-full">
                  <CardHeader>
                    <div className="mx-auto bg-campus-blue/10 p-4 rounded-full w-fit">
                      {value.icon}
                    </div>
                    <CardTitle className="mt-4">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
