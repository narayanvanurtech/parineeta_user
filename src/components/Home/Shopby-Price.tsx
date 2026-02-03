import React from 'react';

interface PriceCardProps {
  price: string;
  imageUrl: string;
}

const PriceCard: React.FC<PriceCardProps> = ({ price, imageUrl }) => {
  return (
    <div className="overflow-hidden">
      {/* Image Container */}
      <div className="relative p-4">
        <img 
          src={imageUrl} 
          alt={`Products under ${price}`}
          className="w-full h-50 object-cover rounded-lg"   
        />
        
        {/* Price Badge Inside Image Div */}
        <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 px-9 py-17">
         <p className="text-maroon-700 text-2xl font-medium ml-10 mb-0">Under</p>
<p className="text-5xl font-bold text-maroon-900 -mt-2">{price}</p> {/* Added negative margin-top */}
        </div>
      </div>
    </div>
  );
};

const ShopByPrice: React.FC = () => {
  const priceRanges = [
    { price: '₹999', imageUrl: '/update-banner.png' },
    { price: '₹1999', imageUrl: '/update-banner.png' },
    { price: '₹2999', imageUrl: '/update-banner.png' },
    { price: '₹3999', imageUrl: '/update-banner.png' }
  ];

  return (
    // CHANGED: Added background color #FAF6EF
    <div className="py-8 px-4" style={{ backgroundColor: '#FAF6EF' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header with golden lines */}
        <div className="text-center mb-10">
          <div className="relative flex items-center justify-center mb-4">
            {/* Golden line on left side */}
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-amber-600"></div>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic mx-2 sm:mx-3 min-w-max px-2">   
              Shop By Price
            </h2>

            {/* Golden line on right side */}
            <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-amber-400 to-amber-600"></div>
          </div>
          
          <p className="text-gray-600 text-sm tracking-wide">
            Brilliant designs and unparalleled craftsmanship
          </p>
        </div>

        {/* Price Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {priceRanges.map((item, index) => (
            <PriceCard key={index} price={item.price} imageUrl={item.imageUrl} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopByPrice;