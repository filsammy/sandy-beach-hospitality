import React from 'react';

export const CareersSection: React.FC = () => {
    return (
        <section id="careers" className="py-24 bg-sand-100">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-8">Careers</h2>
                <p className="text-xl font-medium text-slate-600 mb-8">
                    Are you passionate about the Hospitality Industry? <br />
                    At Sandy Beach Hospitality, we’re excited to grow our team with exceptional talent who are eager to make a difference.
                </p>
                <p className="text-2xl font-serif font-bold text-ocean-600 mb-8">We want to hear from you!</p>
                <a href="mailto:duran.angelica@sandybeachhospitality.com" className="inline-block px-8 py-4 bg-white border-2 border-ocean-200 rounded-full font-bold text-ocean-800 hover:bg-ocean-500 hover:text-white hover:border-ocean-500 transition-all shadow-lg hover:shadow-xl">
                    Email: duran.angelica@sandybeachhospitality.com
                </a>
            </div>
        </section>
    );
};
