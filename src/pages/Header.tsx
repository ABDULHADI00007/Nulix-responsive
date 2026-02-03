import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-5 md:py-6">
          <div className="flex items-center justify-between md:justify-center md:gap-8 lg:gap-16">
            
            {/* Left Navigation - Hidden on mobile */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <a
                href="#home"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors text-sm lg:text-base"
              >
                Home
              </a>
              <a
                href="#analytics"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors text-sm lg:text-base"
              >
                Analytics
              </a>
            </nav>

            {/* Center Logo */}
            <div className="flex-shrink-0">
              <img
                src={logo}
                alt="NuHelixRE"
                className="h-10 md:h-12 lg:h-14 w-auto object-contain"
              />
            </div>

            {/* Right Navigation - Hidden on mobile */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <a
                href="#services"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors text-sm lg:text-base"
              >
                Services
              </a>
              <a
                href="#contact"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors text-sm lg:text-base"
              >
                Contact Us
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-800" />
              ) : (
                <Menu className="w-6 h-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <a
                href="#home"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#analytics"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Analytics
              </a>
              <a
                href="#services"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#contact"
                className="text-gray-800 hover:text-[#BCBF4F] font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </header>

    </>
  );
};

export default Header;