import React from 'react';
import { Palmtree, Instagram, Facebook } from 'lucide-react';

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
            <p className="text-white/70 text-sm leading-relaxed font-medium">
              Experience state-of-the art facilities and world class personalized service at Sandy Beach Hospitality.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6 text-ocean-200">The Spots</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><a href="#canvas-boutique-hotel" className="hover:text-ocean-400 transition-colors">Canvas Boutique Hotel</a></li>
              <li><a href="#the-strand-boutique-resort" className="hover:text-ocean-400 transition-colors">The Strand Boutique Resort</a></li>
              <li><a href="#spin-designer-hostel" className="hover:text-ocean-400 transition-colors">Spin Designer Hostel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6 text-ocean-200">Contact Us</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><span className="block text-ocean-400 text-xs uppercase mb-1">Phone</span>+63-2-8772-6272 loc. 103 <br /> +63-2-7000-4768</li>
              <li><span className="block text-ocean-400 text-xs uppercase mb-1">Email</span>info@sandybeachhospitality.com</li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href="https://www.facebook.com/profile.php?id=61561543921265" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white"><Facebook size={20} /></a>
              <a href="https://www.instagram.com/sbhph/" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors text-white"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6 text-ocean-200">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4">Subscribe to our newsletter for updates.</p>
            <form className="flex flex-col gap-2">
              <input type="email" placeholder="Email" className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:border-ocean-400" />
              <button className="bg-ocean-500 text-white font-bold text-xs uppercase py-2 rounded-full hover:bg-ocean-400 transition-colors">Send</button>
            </form>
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