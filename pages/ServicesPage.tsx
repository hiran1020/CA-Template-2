
import React, { useState } from 'react';
import type { Service } from '../types';
import { AuditIcon, TaxIcon, AdvisoryIcon, AccountingIcon } from '../components/IconComponents';

const services: Service[] = [
    {
        icon: <AuditIcon />,
        title: 'Audit & Assurance',
        description: 'Independent and objective assurance on your financial statements.',
        details: 'Our audit and assurance services are designed to enhance the reliability of financial information for investors, creditors, and other stakeholders. We adhere to the highest standards of independence and professional objectivity. Our services include statutory audits, internal audits, and reviews of financial statements.'
    },
    {
        icon: <TaxIcon />,
        title: 'Taxation Services',
        description: 'Comprehensive tax planning, compliance, and advisory.',
        details: 'We help you navigate the complex world of taxation. Our experts provide strategic tax planning to minimize liabilities while ensuring full compliance with all regulations. We assist with corporate tax, personal income tax, indirect taxes (like GST/VAT), and international taxation matters.'
    },
    {
        icon: <AdvisoryIcon />,
        title: 'Business Advisory',
        description: 'Strategic insights to drive business growth and efficiency.',
        details: 'Beyond traditional accounting, we act as your strategic advisors. We offer services in corporate finance, risk management, business valuation, due diligence for mergers and acquisitions, and strategic planning to help you make informed decisions and achieve sustainable growth.'
    },
    {
        icon: <AccountingIcon />,
        title: 'Accounting & Bookkeeping',
        description: 'Reliable and accurate accounting to support your operations.',
        details: 'Our team ensures your financial records are accurate, up-to-date, and compliant. We provide a full range of accounting services, including bookkeeping, payroll processing, management accounting, and the preparation of financial statements, freeing you to focus on your core business.'
    }
];


const ServicesPage = () => {
    const [activeService, setActiveService] = useState(services[0]);

    return (
        <div className="bg-background text-foreground">
            <header className="bg-muted dark:bg-muted/20 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold sm:text-5xl">Our Expert Services</h1>
                    <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">Comprehensive financial solutions, tailored to fuel your success.</p>
                </div>
            </header>
            
            <main className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Service Tabs */}
                        <div className="lg:w-1/3 space-y-4">
                            {services.map(service => (
                                <button
                                    key={service.title}
                                    onClick={() => setActiveService(service)}
                                    className={`w-full text-left p-6 rounded-lg transition-all duration-300 ${
                                        activeService.title === service.title
                                            ? 'bg-primary text-primary-foreground shadow-lg'
                                            : 'bg-card dark:bg-muted/30 hover:bg-muted dark:hover:bg-muted/50'
                                    }`}
                                >
                                    <h3 className="text-xl font-bold">{service.title}</h3>
                                    <p className={`mt-1 ${ activeService.title === service.title ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{service.description}</p>
                                </button>
                            ))}
                        </div>

                        {/* Service Content */}
                        <div className="lg:w-2/3">
                            <div className="bg-card dark:bg-muted/20 p-8 rounded-lg shadow-xl min-h-[300px]">
                                <div className="flex items-center gap-6 mb-6">
                                    <div className="bg-accent/20 p-4 rounded-full">
                                        {activeService.icon}
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-extrabold text-foreground">{activeService.title}</h2>
                                    </div>
                                </div>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {activeService.details}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ServicesPage;