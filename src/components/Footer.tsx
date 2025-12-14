import React from 'react';
import { Palmtree, Instagram, Facebook } from 'lucide-react';
import { CONTACT_INFO, ADDRESS, SOCIAL_LINKS } from '@/lib/constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-ocean-950 text-white pt-24 pb-12 rounded-t-[3rem] mt-[-3rem] relative z-20">
      <div className="container mx-auto px-6 max-w-[1140px]">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="flex items-center space-x-2 text-2xl font-serif font-black tracking-tight mb-6 group">
              <Palmtree size={28} className="text-ocean-500 group-hover:rotate-12 transition-transform" />
              <span>Sandy Beach</span>
            </a>
            <p className="text-white/70 text-sm leading-relaxed font-medium mb-4">
              Experience state-of-the-art facilities and world-class personalized service.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6 text-ocean-200">Address</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              {ADDRESS.line1}<br />
              {ADDRESS.line2}
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6 text-ocean-200">Contact Us</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><span className="block text-ocean-400 text-xs uppercase mb-1">Phone</span>{CONTACT_INFO.phone.map(p => <div key={p}>{p}</div>)}</li>
              <li><span className="block text-ocean-400 text-xs uppercase mb-1">Email</span>{CONTACT_INFO.email}</li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white"><Facebook size={20} /></a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white"><Instagram size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Sandy Beach Hospitality.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://www.sandybeachhospitality.com/privacy-policy" className="hover:text-white/80">Privacy Policy</a>
            <a href="https://www.sandybeachhospitality.com/terms-of-service" className="hover:text-white/80">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;