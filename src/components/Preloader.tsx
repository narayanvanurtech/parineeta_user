
import { useEffect, useState } from 'react';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#510400]">
      <div className="flex items-center justify-center">
        {/* Logo with blink animation */}
        <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 flex items-center justify-center animate-pulse">
          <img
            src="/Images/logo/bgremove.png"
            alt="Pareenta Logo"
            className="w-full h-full object-contain"
            onError={(e) => {
              e.currentTarget.src = 'data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="200" height="200" fill="%23ffffff" opacity="0.1"/%3E%3Ctext x="100" y="110" text-anchor="middle" dominant-baseline="central" fill="%23ffffff" font-size="120" font-weight="bold" font-family="serif"%3EP%3C/text%3E%3C/svg%3E';
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;