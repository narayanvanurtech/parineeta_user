import React from 'react';

interface ProductCardProps {
  category: string;
  name: string;
  originalPrice: string;
  salePrice: string;
  savings: string;
  image: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  category, 
  name, 
  originalPrice, 
  salePrice, 
  savings,
  image 
}) => {
  return (
    <div className="flex flex-col items-center p-3 xs:p-4 hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
      {/* CHANGED: Increased width on both sides by making the container wider */}
      <div className="w-40 h-36 xs:w-44 xs:h-40 sm:w-48 sm:h-44 md:w-52 md:h-48 lg:w-56 lg:h-52 mb-3 xs:mb-4 flex items-center justify-center bg-white rounded-lg">
        <img 
          src={image} 
          alt={name}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      
      <div className="text-left w-full border-t border-gray-200 xs:border-gray-300 pt-2 xs:pt-3">
        <h3 className="text-xs xs:text-sm font-semibold text-gray-800 mb-1">{category}</h3>
        <p className="text-[10px] xs:text-xs text-gray-600 mb-2 line-clamp-2">{name}</p>
        
        <div className="flex items-center gap-1 xs:gap-2 flex-wrap">
          <span className="text-[10px] xs:text-xs text-gray-500 line-through">₹{originalPrice}</span>
          <span className="text-xs xs:text-sm font-bold text-gray-900">₹{salePrice}</span>
          <span className="text-[10px] xs:text-xs bg-yellow-100 text-yellow-800 px-1 xs:px-2 py-0.5 rounded">
            Save ₹{savings}
          </span>
        </div>
      </div>
    </div>
  );
};

const CuratedSparks: React.FC = () => {
  const products = [
    {
      category: 'Rings',
      name: 'Randana Crescent Ring',
      originalPrice: '50,000',
      salePrice: '43,500',
      savings: '6,700',
      image: '/Images/jewellery/gold-1.png'
    },
    {
      category: 'Rings',
      name: 'Karishma Diamond Pavé Ring',
      originalPrice: '9,849',
      salePrice: '8,899',
      savings: '950',
      image: '/Images/jewellery/gold-2.png'
    },
    {
      category: 'Earrings',
      name: 'Luna Charm Hoop Earrings',
      originalPrice: '4,399',
      salePrice: '3,899',
      savings: '500',
      image: '/Images/jewellery/gold-3.png'
    },
    {
      category: 'Rings',
      name: 'Aria Minimalist Pendant Necklace',
      originalPrice: '5,699',
      salePrice: '4,899',
      savings: '700',
      image: '/Images/jewellery/gold-4.png'
    },
    {
      category: 'Rings',
      name: 'Hilton 3 Wire Bracelet',
      originalPrice: '5,699',
      salePrice: '3,899',
      savings: '2700',
      image: '/Images/jewellery/gold-5.png'
    }
  ];

  return (
    <div className="py-6 xs:py-8 sm:py-10 md:py-12 px-3 xs:px-4 sm:px-6" style={{ backgroundColor: '#FAF6EF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header with golden lines on both sides */}
        <div className="relative flex items-center justify-center mb-6 xs:mb-8">
          {/* Left golden line */}
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
          
          {/* Heading with background */}
          <div className="relative px-4 xs:px-6 mx-2 xs:mx-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic text-center min-w-max px-1">   
              Curated Sparks of <span className="italic">Brilliance</span>
            </h2>
            <p className="text-xs text-gray-600 mt-1 xs:mt-2 max-w-xs xs:max-w-sm mx-auto text-center">
              Innovative designs fusing heritage with contemporary flair
            </p>
          </div>
          
          {/* Right golden line */}
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
        </div>

        {/* Products Container */}
        <div className="p-4 xs:p-6 md:p-10 mb-4 xs:mb-6">
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 xs:gap-4 sm:gap-5">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button className="hover:bg-amber-100 text-gray-900 px-6 xs:px-8 py-2 xs:py-3 text-sm xs:text-base transition-all duration-300 group" style={{ backgroundColor: '#FAF6E6' }}>
            <span className="font-medium">Shop New Arrivals</span>
            <span className="ml-1 xs:ml-2 inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CuratedSparks;