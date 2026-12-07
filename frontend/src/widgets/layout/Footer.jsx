import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const Footer = () => {
  

  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 px-4">
      {/* Ligne dorée en haut */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c9a227]/30 to-transparent mb-16" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-3xl font-extralight tracking-[0.2em] text-white">OPTIC</span>
              <span className="text-3xl font-light tracking-[0.2em] bg-gradient-to-r from-[#c9a227] to-[#d4af37] bg-clip-text text-transparent">GLASS</span>
            </Link>
            <p className="text-white/40 mb-8 max-w-md font-light leading-relaxed">
              Excellence for your vision
            </p>
            <div className="space-y-3 text-sm text-white/50">
              <p>A portfolio demonstration by Shay Acoca, Full Stack Developer.</p>
              <Link to="/contact" className="inline-flex min-h-[44px] items-center gap-3 hover:text-[#c9a227] transition-colors">
                <Mail size={16} className="text-[#c9a227]" />
                Contact form (demo)
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-[#c9a227] text-xs tracking-[0.2em] uppercase mb-6">Collection</h4>
            <ul className="space-y-3">
              <li><Link to="/glasses" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Eyeglasses</Link></li>
              <li><Link to="/sunglasses" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Sunglasses</Link></li>
              <li><Link to="/brands" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Brands</Link></li>
              <li><Link to="/categories" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Categories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#c9a227] text-xs tracking-[0.2em] uppercase mb-6">Stores</h4>
            <ul className="space-y-3">
              <li><Link to="/stores" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Find a Store</Link></li>
              <li><Link to="/about" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Contact</Link></li>
              <li><Link to="/faq" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#c9a227] text-xs tracking-[0.2em] uppercase mb-6">My Account</h4>
            <ul className="space-y-3">
              <li><Link to="/auth" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">Sign In</Link></li>
              <li><Link to="/profile" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">My Profile</Link></li>
              <li><Link to="/orders" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">My Orders</Link></li>
              <li><Link to="/favorites" className="text-white/50 hover:text-[#c9a227] transition-colors text-sm">My Favorites</Link></li>
            </ul>
          </div>
        </div>

        {/* Honest notice instead of store promises: this is a demo shop. */}
        <div className="mb-16 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center text-sm text-white/55" data-testid="demo-notice">
          Demo store: Brand names identify the frames in the photos. OpticGlass is a portfolio demo: it is not affiliated with these brands, not an authorised retailer, and sells nothing. Prices are demo prices; no order, payment, delivery or warranty is real.
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-white/30 text-xs tracking-wide mb-2">
                © 2026 Optic Glass. All rights reserved.
              </p>
              <p className="text-white/20 text-[10px] max-w-md">
                Product photos: Wikimedia Commons and Unsplash contributors, under free licences. Trademarks belong to their owners.
              </p>
            </div>
            <div className="flex gap-8 text-xs">
              <Link to="/faq" className="text-white/30 hover:text-[#c9a227] transition-colors tracking-wide">About this demo</Link>
              <Link to="/credits" className="text-white/30 hover:text-[#c9a227] transition-colors tracking-wide">Photo credits</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
