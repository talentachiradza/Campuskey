
    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { FileText, Search, Phone, ShieldCheck } from 'lucide-react';
    import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

    const steps = [
      {
        icon: <Search className="h-10 w-10 text-blue-500" />,
        title: 'Search & Filter',
        description:
          'Use our powerful search and filter tools to find accommodation that matches your budget, preferred location, and desired amenities.',
      },
      {
        icon: <FileText className="h-10 w-10 text-green-500" />,
        title: 'View Listings',
        description:
          'Explore detailed listings with high-quality photos, comprehensive descriptions, and landlord information. See what each property has to offer.',
      },
      {
        icon: <Phone className="h-10 w-10 text-yellow-500" />,
        title: 'Contact Landlords',
        description:
          'Easily connect with landlords or agents directly through our platform using WhatsApp or phone calls to ask questions or schedule a viewing.',
      },
      {
        icon: <ShieldCheck className="h-10 w-10 text-red-500" />,
        title: 'Apply Securely',
        description:
          'For our managed ResCampus and Complex accommodations, you can apply directly through our secure online application portal.',
      },
    ];

    const faqItems = [
      {
        question: 'Is Campus Key Zimbabwe free for students?',
        answer: 'Yes! Our platform is completely free for students to search, find, and contact landlords for off-campus accommodation.'
      },
      {
        question: 'How do I know if a landlord is legitimate?',
        answer: 'We encourage you to be cautious. We have a verification process for landlords, but always insist on viewing a property and signing a lease agreement before making any payments.'
      },
      {
        question: 'What is ResCampus?',
        answer: 'ResCampus is our premium, fully managed student accommodation complexes, offering a secure and conducive environment for learning. You can apply for these directly on our site.'
      },
      {
        question: 'Can I rate a landlord or property?',
        answer: 'Yes, after a successful tenancy period, you will be able to rate and review landlords, helping other students make informed decisions.'
      },
    ];

    const StudentGuidePage = () => {
      return (
        <>
          <Helmet>
            <title>Student Guide - Campus Key Zimbabwe</title>
            <meta name="description" content="Your step-by-step guide to finding the perfect student accommodation in Zimbabwe with Campus Key." />
          </Helmet>
          <div className="bg-white text-gray-800 dark:bg-gray-900 dark:text-white">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="py-20 px-4 text-center bg-blue-700 text-white"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Student Guide</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">
                Finding your perfect student home is easy with Campus Key. Here's how it works.
              </p>
            </motion.section>

            <section className="py-20 px-4">
              <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">How It Works: 4 Easy Steps</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {steps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="text-center h-full hover:shadow-lg transition-shadow dark:bg-gray-800">
                        <CardHeader>
                          <div className="mx-auto bg-blue-100 dark:bg-blue-900/50 rounded-full p-4 w-24 h-24 flex items-center justify-center mb-4">
                            {step.icon}
                          </div>
                          <CardTitle>{step.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900/50">
              <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                <div className="max-w-4xl mx-auto space-y-6">
                  {faqItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="dark:bg-gray-800">
                        <CardHeader>
                          <CardTitle className="text-lg">{item.question}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 dark:text-gray-300">{item.answer}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </>
      );
    };

    export default StudentGuidePage;
  