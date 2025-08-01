import React from 'react';
import { NavLink } from 'react-router-dom';
import { AuditIcon, TaxIcon, AdvisoryIcon, AccountingIcon, CheckCircleIcon, QuoteIcon } from '../components/IconComponents';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
    {
        quote: "Hiran CA transformed our financial reporting process. Their team is knowledgeable, responsive, and an absolute pleasure to work with. Their insights have been invaluable.",
        name: "Samantha Lee",
        company: "CEO, Innovatech"
    },
    {
        quote: "The advisory services we received were top-notch. They provided clear, strategic guidance that has directly contributed to our growth. Highly recommended!",
        name: "Raj Patel",
        company: "Founder, Growth Solutions"
    }
];

const HomePage = () => {
    return (
        <div className="bg-background text-foreground">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Clarity in</span>{' '}
                                    <span className="block text-accent xl:inline">Complexity</span>
                                </h1>
                                <p className="mt-3 text-base text-muted-foreground sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Expert chartered accountancy services delivering insight, integrity, and financial peace of mind for your growing business.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <NavLink to="/services" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 md:py-4 md:text-lg md:px-10 transition-colors">
                                            Our Services
                                        </NavLink>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <NavLink to="/contact" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-accent-foreground bg-accent hover:bg-accent/90 md:py-4 md:text-lg md:px-10 transition-colors">
                                            Contact Us
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=2070&auto=format&fit=crop" alt="Financial documents and calculator" />
                     <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent lg:bg-gradient-to-l"></div>
                </div>
            </section>
            
            {/* Stats Section */}
            <section className="py-20 bg-muted dark:bg-muted/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-4">
                            <h3 className="text-4xl font-extrabold text-accent">20+</h3>
                            <p className="mt-2 text-lg font-medium text-muted-foreground">Years of Combined Experience</p>
                        </div>
                        <div className="p-4">
                             <h3 className="text-4xl font-extrabold text-accent">99%</h3>
                            <p className="mt-2 text-lg font-medium text-muted-foreground">Client Satisfaction Rate</p>
                        </div>
                        <div className="p-4">
                             <h3 className="text-4xl font-extrabold text-accent">500+</h3>
                            <p className="mt-2 text-lg font-medium text-muted-foreground">Clients Served</p>
                        </div>
                     </div>
                </div>
            </section>

             {/* Why Choose Us Section */}
             <section className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                         <img src="https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=2070&auto=format&fit=crop" alt="Team collaborating in a modern office" className="rounded-lg shadow-2xl"/>
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl mb-6">Your Strategic Financial Partner</h2>
                        <p className="text-xl text-muted-foreground mb-8">We go beyond the numbers to provide strategic insights that drive your business forward.</p>
                        <ul className="space-y-6">
                            <li className="flex items-start">
                                <CheckCircleIcon />
                                <div>
                                    <h4 className="font-bold text-foreground text-lg">Client-Centric Approach</h4>
                                    <p className="text-muted-foreground">Our services are tailored to your unique needs and business objectives for maximum impact.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon />
                                <div>
                                    <h4 className="font-bold text-foreground text-lg">Technology-Driven Solutions</h4>
                                    <p className="text-muted-foreground">We leverage the latest financial technology to ensure efficiency, accuracy, and timely results.</p>
                                </div>
                            </li>
                             <li className="flex items-start">
                                <CheckCircleIcon />
                                <div>
                                    <h4 className="font-bold text-foreground text-lg">Unwavering Integrity</h4>
                                    <p className="text-muted-foreground">We uphold the highest ethical standards, ensuring trust and transparency in all our partnerships.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

             {/* Testimonials Section */}
            <section className="py-24 bg-muted dark:bg-muted/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">What Our Clients Say</h2>
                        <p className="mt-4 text-lg text-muted-foreground">Real stories from businesses we've helped succeed.</p>
                    </div>
                     <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <figure key={index} className="bg-card dark:bg-secondary/10 p-8 rounded-lg shadow-lg">
                                <QuoteIcon />
                                <blockquote className="mt-4 text-lg text-foreground">
                                    <p>"{testimonial.quote}"</p>
                                </blockquote>
                                <figcaption className="mt-6">
                                    <div className="font-bold text-foreground">{testimonial.name}</div>
                                    <div className="text-muted-foreground">{testimonial.company}</div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;