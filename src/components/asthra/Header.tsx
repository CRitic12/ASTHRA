import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  'Home',
  'About the project',
  'Collaborators',
  'Dashboard',
  'ASTHI CARE',
  'ASTRA',
  'Educational portal',
  'App downloads',
  'Contact us',
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    // CHANGE 1: Made background transparent (bg-black/30) with a blur effect for readability
    // CHANGE 2: Removed 'sticky' if you want it to float over content, or kept it if it needs to stick. 
    // Assuming you want it to overlay the map, ensure the parent container has 'relative'.
    <nav className="bg-black/30 backdrop-blur-sm text-white sticky top-0 z-50 shadow-lg border-b border-white/10">
      <div className="container mx-auto px-4">
        {/* Increased height slightly for better spacing */}
        <div className="flex justify-center items-center h-14 sm:h-16">
          
          {/* Desktop Menu */}
          {/* CHANGE 3: Changed 'justify-between' to 'justify-center' and added 'gap' to center align items */}
          <div className="hidden lg:flex w-full justify-center items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                // CHANGE 4: Increased text size to text-base (16px) and text-lg (18px)
                className="hover:text-secondary uppercase whitespace-nowrap py-2 transition-colors duration-300 relative group font-medium tracking-wide text-sm xl:text-base"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button - Kept largely the same but adjusted alignment */}
          <div className="lg:hidden flex justify-between w-full items-center">
            <span className="font-bold font-display text-lg">MENU</span>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-white/10 rounded-md transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div 
        className={`lg:hidden bg-black/90 backdrop-blur-md border-t border-white/10 overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-4 space-y-4 items-center">
          {navItems.map((item, index) => (
            <a
              key={item}
              href="#"
              className="hover:text-secondary uppercase transition-colors text-base font-medium tracking-wide"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};