import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <div className="container mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            {/* Main Heading */}
            <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[0.9] uppercase tracking-tight mb-8 lg:mb-16">
              <span className="text-dark-text">Unique Wide </span>
              <span className="text-accent-gold">Band Diamond Rings</span>
            </h1>
            
            {/* Description */}
            <div className="mb-8 lg:mb-12 max-w-md">
              <p className="font-avenir text-base leading-relaxed">
                <span className="text-accent-gold">These rings, with their generous bands and </span>
                <span className="text-dark-text">captivating diamonds, do more than adorn a finger; they tell a story. A story of craftsmanship, tradition, and personal expression that transcends time and fashion.</span>
              </p>
            </div>
          </div>

          {/* Center - Main Ring Image */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Decorative border */}
              <div className="absolute inset-0 border border-accent-gold rounded-tr-[200px] lg:rounded-tr-[280px] transform translate-x-4 translate-y-4 z-0"></div>
              
              {/* Main image */}
              <div className="relative z-10 rounded-tr-[200px] lg:rounded-tr-[280px] overflow-hidden">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/c30975de78576cfb486cc72b2166bec7fc8af9ab?width=1182" 
                  alt="Diamond ring on finger"
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Decorative diamond */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-white transform rotate-45 z-20"></div>
              
              {/* Star decoration */}
              <div className="absolute top-6 right-6 z-30">
                <svg width="32" height="32" viewBox="0 0 43 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.4009 0.516602C22.5459 11.8261 31.4922 20.7695 42.8017 21.9142C31.4922 23.0589 22.5459 32.0023 21.4009 43.3118C20.2558 32.0023 11.3095 23.0589 0 21.9142C11.3095 20.7695 20.2558 11.8261 21.4009 0.516602Z" fill="#CA9652"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right - Secondary Ring Image */}
          <div className="lg:col-span-3 order-3 flex justify-center lg:justify-start">
            <div className="relative w-48 md:w-56 lg:w-full max-w-xs">
              {/* Decorative border */}
              <div className="absolute inset-0 border border-accent-gold rounded-tr-[120px] lg:rounded-tr-[160px] transform translate-x-2 translate-y-2 z-0"></div>
              
              {/* Secondary image */}
              <div className="relative z-10 rounded-tr-[120px] lg:rounded-tr-[160px] overflow-hidden">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/cfcc875814f6e0a36960041b5ba47accc5b5a338?width=557" 
                  alt="Collection of diamond rings"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section with CTA */}
        <div className="flex justify-center lg:justify-end mt-16 lg:mt-24">
          <div className="flex justify-center lg:justify-end">
            <Button 
              className="bg-accent-gold hover:bg-accent-gold/90 text-white font-avenir text-base px-6 py-4 h-auto rounded-xl uppercase tracking-wider font-normal flex items-center gap-3 min-w-[200px] justify-between"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
