
import React from 'react';

const ContactPage = () => {
    const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        event.currentTarget.reset();
    };

    return (
        <div className="bg-background text-foreground">
            <header className="bg-muted dark:bg-muted/20 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold sm:text-5xl">Get In Touch</h1>
                    <p className="mt-4 text-xl text-muted-foreground max-w-3xl mx-auto">We're here to help. Reach out to us with your questions or to start a conversation about your financial needs.</p>
                </div>
            </header>

            <div className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        
                        {/* Contact Form */}
                        <div className="bg-card dark:bg-muted/20 p-8 rounded-lg shadow-lg border border-border/40">
                            <h2 className="text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
                             <form className="space-y-6" onSubmit={handleFormSubmit}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground">Full Name</label>
                                    <input type="text" name="name" id="name" required className="mt-1 block w-full px-3 py-2 bg-background border border-border/50 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground">Email Address</label>
                                    <input type="email" name="email" id="email" required className="mt-1 block w-full px-3 py-2 bg-background border border-border/50 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-muted-foreground">Message</label>
                                    <textarea name="message" id="message" rows={4} required className="mt-1 block w-full px-3 py-2 bg-background border border-border/50 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm"></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                        
                        {/* Contact Info & Map */}
                        <div className="space-y-8">
                             <div className="bg-card dark:bg-muted/20 p-8 rounded-lg shadow-lg border border-border/40">
                                <h3 className="text-2xl font-bold text-foreground mb-4">Our Office</h3>
                                 <div className="space-y-4 text-lg text-muted-foreground">
                                    <p>Satdobato-15, Lalitpur, Nepal</p>
                                    <p>Phone: (+977) 9765305469</p>
                                    <p>Email: <a href="mailto:hiran.basnet2@gmail.com" className="text-accent hover:underline">hiran.basnet2@gmail.com</a></p>
                                </div>
                            </div>
                            <div>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.358245811776!2d85.32091417511202!3d27.67518597620182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19d3cff4ab1b%3A0x1c975239a9e3a628!2sBirendra%20Memorial%20Swimming%20Complex!5e0!3m2!1sen!2snp!4v1720436405786!5m2!1sen!2snp"
                                    className="w-full h-80 rounded-lg shadow-lg border border-border/40"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Office Location Map">
                                </iframe>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;