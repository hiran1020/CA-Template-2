import React from 'react';
import type { JobOpening } from '../types';
import { CheckCircleIcon } from '../components/IconComponents';

const jobOpenings: JobOpening[] = [
    {
        title: 'Audit Associate',
        location: 'Lalitpur, Nepal',
        description: 'We are seeking a motivated Audit Associate to join our dynamic assurance team. The ideal candidate will have a degree in accounting and a passion for detail.'
    },
    {
        title: 'Senior Tax Consultant',
        location: 'Lalitpur, Nepal',
        description: 'An experienced tax professional is required to manage a portfolio of clients, providing expert advice on complex tax matters and ensuring compliance.'
    },
    {
        title: 'Intern - Accounting Services',
        location: 'Remote/Lalitpur',
        description: 'An exciting opportunity for students pursuing an accounting degree to gain hands-on experience in bookkeeping, payroll, and financial statement preparation.'
    }
];

const CareersPage = () => {
    return (
        <div className="bg-background text-foreground">
             <header className="bg-muted dark:bg-muted/20 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl">Careers at Hiran CA</h1>
                    <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">Join a team of professionals dedicated to excellence and client success. Grow your career with us.</p>
                </div>
            </header>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="order-2 md:order-1">
                             <h2 className="text-3xl font-bold text-foreground mb-4">Why Build Your Career Here?</h2>
                            <p className="text-lg text-muted-foreground mb-6">
                                At Hiran CA, we believe our people are our greatest asset. We foster a collaborative, supportive, and growth-oriented environment where you can build a rewarding and impactful career.
                            </p>
                             <ul className="space-y-4">
                                <li className="flex items-start">
                                    <CheckCircleIcon />
                                    <div>
                                        <h4 className="font-bold text-foreground">Continuous Professional Growth</h4>
                                        <p className="text-muted-foreground">We invest heavily in your development with ongoing training, mentorship programs, and opportunities to tackle challenging projects.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircleIcon />
                                    <div>
                                        <h4 className="font-bold text-foreground">An Inclusive & Diverse Culture</h4>
                                        <p className="text-muted-foreground">We celebrate diversity and are committed to creating an inclusive, respectful environment for all employees to thrive.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="order-1 md:order-2">
                             <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop" alt="A diverse team working collaboratively" className="rounded-lg shadow-xl"/>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="bg-muted dark:bg-muted/20 py-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">Current Openings</h2>
                    <div className="space-y-8">
                        {jobOpenings.map(job => (
                            <div key={job.title} className="bg-card dark:bg-secondary/10 p-6 rounded-lg shadow-md border border-border/40 hover:shadow-xl transition-shadow">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                                    <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                                    <span className="bg-accent/20 text-accent font-semibold px-3 py-1 rounded-full text-sm mt-2 sm:mt-0 self-start">{job.location}</span>
                                </div>
                                <p className="mt-4 text-muted-foreground">{job.description}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-16 bg-card dark:bg-secondary/10 p-8 rounded-lg shadow-lg border-2 border-accent/30">
                        <h3 className="text-2xl font-bold text-foreground">Ready to Apply?</h3>
                        <p className="mt-4 text-lg text-muted-foreground">
                            If you're passionate about finance and eager to make an impact, we'd love to hear from you. Please send your resume and a cover letter to:
                        </p>
                        <a href="mailto:hiran.basnet2@gmail.com" className="mt-4 inline-block text-lg font-bold text-accent hover:underline">
                            hiran.basnet2@gmail.com
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersPage;