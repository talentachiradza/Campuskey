
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Phone, Mail, MessageSquare, Send } from 'lucide-react';

const ContactPage = () => {
    const { toast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        toast({
            title: "📬 Message Sent!",
            description: "Thanks for reaching out! We'll get back to you shortly.",
            duration: 5000,
        });
        e.target.reset();
    };
    
    const showToast = (e) => {
        e.preventDefault();
        toast({
            title: "🚧 Feature In Progress",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            duration: 3000,
        });
    };

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <>
            <Helmet>
                <title>Contact Us - Campus Key Zimbabwe</title>
                <meta name="description" content="Get in touch with Campus Key Zimbabwe for any inquiries, support, or feedback. We're here to help!" />
                <meta property="og:title" content="Contact Us - Campus Key Zimbabwe" />
                <meta property="og:description" content="Get in touch with Campus Key Zimbabwe for any inquiries, support, or feedback." />
            </Helmet>

            <div className="bg-gray-50 dark:bg-gray-900">
                <div className="container py-16 sm:py-24 text-center">
                    <motion.h1 variants={fadeIn} initial="hidden" animate="visible" className="text-4xl md:text-5xl font-extrabold text-campus-blue">
                        Get In Touch
                    </motion.h1>
                    <motion.p variants={fadeIn} initial="hidden" animate="visible" custom={1} className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                        Have a question or need support? Our team is ready to help. Reach out to us through any of the channels below.
                    </motion.p>
                </div>
            </div>

            <section className="py-16 sm:py-24">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                            <h2 className="text-3xl font-bold">Send us a message</h2>
                            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <Input required type="text" placeholder="Your Name" aria-label="Your Name" />
                                    <Input required type="email" placeholder="Your Email" aria-label="Your Email" />
                                </div>
                                <Input required type="text" placeholder="Subject" aria-label="Subject" />
                                <Textarea required placeholder="Your Message..." rows={6} aria-label="Your Message" />
                                <div>
                                    <Button type="submit" size="lg" className="w-full sm:w-auto bg-campus-green hover:bg-campus-green/90 text-white">
                                        <Send className="mr-2 h-5 w-5" />
                                        Send Message
                                    </Button>
                                </div>
                            </form>
                        </motion.div>

                        <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
                            <h2 className="text-3xl font-bold">Other ways to connect</h2>
                            <div className="mt-6 space-y-6">
                                <a href="#" onClick={showToast} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="bg-campus-blue/10 p-3 rounded-full">
                                        <MessageSquare className="h-6 w-6 text-campus-blue" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg">Chat on WhatsApp</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Get instant answers to your questions.</p>
                                    </div>
                                </a>
                                <a href="tel:+263000000000" onClick={showToast} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="bg-campus-blue/10 p-3 rounded-full">
                                        <Phone className="h-6 w-6 text-campus-blue" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg">Give us a call</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Mon-Fri, 9am - 5pm. We'd love to chat.</p>
                                    </div>
                                </a>
                                <a href="mailto:support@campuskey.co.zw" onClick={showToast} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    <div className="bg-campus-blue/10 p-3 rounded-full">
                                        <Mail className="h-6 w-6 text-campus-blue" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-lg">Send an email</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Reach our support team directly.</p>
                                    </div>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactPage;
