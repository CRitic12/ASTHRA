import { MapPin, Facebook, Twitter, Linkedin, ChevronUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useParallax';

export const Footer = () => {
  const { showScrollTop, scrollToTop } = useScrollPosition();

  return (
    <footer className="bg-asthra-dark text-muted pt-10 sm:pt-12 md:pt-16">
      <div className="container mx-auto px-3 sm:px-4 pb-8 sm:pb-10 flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 justify-between">
        {/* Location */}
        <div className="flex gap-3 sm:gap-4 md:w-1/2">
          <div className="mt-1 flex-shrink-0">
            <MapPin className="text-primary-foreground fill-current w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
          </div>
          <div>
            <h4 className="text-primary-foreground font-bold text-base sm:text-lg mb-3 sm:mb-4 font-display">Location</h4>
            <div className="space-y-0.5 sm:space-y-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
              <p>5G Hub Experience Center,</p>
              <p>Tech City,</p>
              <p>Assam Electronics Development Corporation Limited (AMTRON),</p>
              <p>A Public Sector Enterprise of Assam Government,</p>
              <p>Bongora, Near Lokpriya Gopinath Bordoloi International (LGBI) Airport,</p>
              <p>District Kamrup - 781122,</p>
              <p>State: Assam, India</p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="md:w-1/2 h-48 sm:h-56 md:h-64 bg-muted rounded-lg overflow-hidden relative shadow-lg">
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-card p-2 sm:p-3 shadow-lg rounded-lg z-10 max-w-[160px] sm:max-w-[200px]">
            <h5 className="font-bold text-card-foreground text-xs sm:text-sm font-display">Pasania Para</h5>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Assam</p>
            <a href="#" className="text-primary text-[10px] sm:text-xs hover:underline block mt-1 font-medium">
              View larger map
            </a>
          </div>
          <div 
            className="w-full h-full bg-muted"
            style={{
              backgroundImage: 'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-destructive animate-bounce-subtle">
            <MapPin fill="currentColor" className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/20 py-4 sm:py-5 md:py-6 bg-foreground/5">
        <div className="container mx-auto px-3 sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-[10px] sm:text-xs md:text-sm">
          <div className="text-muted-foreground text-center md:text-left">
            © Designed and developed by DIC, PANJAB UNIVERSITY, CHANDIGARH
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
            <a href="#" className="text-secondary hover:text-secondary/80 transition-colors font-medium">
              | Contact Us |
            </a>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-muted-foreground text-[10px] sm:text-xs">Follow Us:</span>
              {[Facebook, Twitter, Linkedin].map((Icon, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="bg-card text-card-foreground rounded-full p-1.5 sm:p-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 gradient-primary text-primary-foreground p-2 sm:p-2.5 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all z-50 transform hover:scale-110 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </footer>
  );
};
