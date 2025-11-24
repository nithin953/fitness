import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { base44 } from '@/api/base44Client';
import { Menu, X, Compass, Heart, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Layout({ children, currentPageName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  const handleLogout = () => {
    base44.auth.logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <style>{`
        :root {
          --primary: #0A2463;
          --secondary: #FB8500;
          --accent: #06A77D;
          --neutral: #FFFBF2;
        }
        
        * {
          scroll-behavior: smooth;
        }
        
        .gradient-primary {
          background: linear-gradient(135deg, #0A2463 0%, #3E92CC 100%);
        }
        
        .gradient-sunset {
          background: linear-gradient(135deg, #FB8500 0%, #FFB703 100%);
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #0A2463, #06A77D);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .backdrop-blur-glass {
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.85);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-3 group">
              <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                <Compass className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-gradient">Wanderluxe</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link 
                to={createPageUrl('Home')} 
                className="text-slate-700 hover:text-[#0A2463] font-medium transition-colors"
              >
                Discover
              </Link>
              <Link 
                to={createPageUrl('Saved')} 
                className="text-slate-700 hover:text-[#0A2463] font-medium transition-colors flex items-center gap-2"
              >
                <Heart className="w-4 h-4" />
                Saved
              </Link>
              
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-slate-600 text-sm">{user.full_name}</span>
                  <Button 
                    onClick={handleLogout}
                    variant="ghost" 
                    size="sm"
                    className="text-slate-700 hover:text-[#0A2463]"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button 
                  onClick={() => base44.auth.redirectToLogin()}
                  className="gradient-primary text-white hover:opacity-90 rounded-full px-6"
                >
                  Sign In
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-700"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-4 py-6 space-y-4">
              <Link 
                to={createPageUrl('Home')} 
                className="block text-slate-700 hover:text-[#0A2463] font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Discover
              </Link>
              <Link 
                to={createPageUrl('Saved')} 
                className="block text-slate-700 hover:text-[#0A2463] font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Saved Destinations
              </Link>
              {user ? (
                <>
                  <div className="text-slate-600 text-sm pt-2 border-t">{user.full_name}</div>
                  <Button 
                    onClick={handleLogout}
                    variant="outline" 
                    className="w-full"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={() => base44.auth.redirectToLogin()}
                  className="w-full gradient-primary text-white"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0A2463] text-white mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xl font-bold">Wanderluxe</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Discover the world's most beautiful destinations with real-time information and personalized travel planning.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li><Link to={createPageUrl('Home')} className="hover:text-white transition-colors">Destinations</Link></li>
                <li><Link to={createPageUrl('Saved')} className="hover:text-white transition-colors">Saved Places</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <p className="text-slate-300 text-sm mb-4">Join our community of travelers</p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <span className="text-sm">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <span className="text-sm">𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <span className="text-sm">in</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-400 text-sm">
            © 2024 Wanderluxe. Crafted with passion for travelers worldwide.
          </div>
        </div>
      </footer>
    </div>
  );
}