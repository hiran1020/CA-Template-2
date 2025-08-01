
import React from 'react';
import TeamMemberCard from '../components/TeamMemberCard';
import type { TeamMember } from '../types';

const teamMembers: TeamMember[] = [
    { name: 'Hiran Basnet', title: 'Managing Partner, CA', imageUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=250&auto=format&fit=crop' },
    { name: 'Jane Doe', title: 'Senior Partner, Audit', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=250&auto=format&fit=crop' },
    { name: 'John Smith', title: 'Partner, Tax Advisory', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=250&auto=format&fit=crop' },
    { name: 'Emily White', title: 'Director, Consulting', imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop' },
];

const AboutPage = () => {
    return (
        <div className="bg-background text-foreground">
            <header className="bg-muted dark:bg-muted/20 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl">About Hiran CA</h1>
                    <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">Your trusted partners in achieving financial excellence and navigating the complexities of the modern economy.</p>
                </div>
            </header>
            
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                            <p className="text-lg text-muted-foreground mb-4">
                                To provide our clients with exceptional, personalized accounting and financial services. We strive to be recognized for our integrity, expertise, and commitment to helping businesses and individuals achieve their financial goals.
                            </p>
                            <h2 className="text-3xl font-bold text-foreground mb-4 mt-8">Our Core Values</h2>
                            <ul className="space-y-4 text-lg">
                                <li className="font-semibold text-muted-foreground"><span className="text-accent font-bold">Integrity:</span> Upholding the highest ethical standards in all we do.</li>
                                <li className="font-semibold text-muted-foreground"><span className="text-accent font-bold">Excellence:</span> A commitment to delivering quality and value in every aspect of our work.</li>
                                <li className="font-semibold text-muted-foreground"><span className="text-accent font-bold">Collaboration:</span> Working with our clients as a team to achieve the best outcomes.</li>
                                <li className="font-semibold text-muted-foreground"><span className="text-accent font-bold">Innovation:</span> Embracing new technologies and forward-thinking strategies.</li>
                            </ul>
                        </div>
                        <div className="order-1 lg:order-2">
                             <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="A professional team in a meeting" className="rounded-lg shadow-2xl"/>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-muted dark:bg-muted/20 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Meet Our Leadership</h2>
                        <p className="mt-4 text-lg text-muted-foreground">A team of dedicated professionals leading our firm to success.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map(member => <TeamMemberCard key={member.name} member={member} />)}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;