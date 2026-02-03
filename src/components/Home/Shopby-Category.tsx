import React from 'react';
import { useRouter } from 'next/navigation'; // Next.js navigation

interface CategoryCardProps {
  image: string;
  title: string;
  onClick?: () => void; // Added onClick prop
}

const CategoryCard: React.FC<CategoryCardProps> = ({ image, title, onClick }) => {
  return (
    <div className="flex flex-col items-center">
      {/* CHANGED: Added onClick to the image container */}
      <div 
        className="w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 xl:w-52 xl:h-52 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
        onClick={onClick}
      >
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      {/* CHANGED: Reduced margin-top to decrease gap between image and text */}
      <p className="text-xs sm:text-sm font-medium text-gray-800 text-center mt-0.5 sm:mt-2 px-1 leading-tight">{title}</p>
    </div>
  );
};

const ShopByCategory: React.FC = () => {
  const router = useRouter(); // Next.js navigation

  const categories = [
    {
      title: 'Necklaces & Pendants',
      image: '/Images/jewellery/Category-(0).png'
    },
    {
      title: 'Earrings',
      image: '/Images/jewellery/Category-(1).png'
    },
    {
      title: 'Bracelets',
      image: '/Images/jewellery/Category-(2).png'
    },
    {
      title: 'Rings',
      image: '/Images/jewellery/Category-(3).png'
    },
    {
      title: 'Engagement Rings',
      image: '/Images/jewellery/Category-(4).png'
    },
    {
      title: 'Bangles',
      image: '/Images/jewellery/Category-(5).png'
    }
  ];

  // Click on go to next page 
 const handleCategoryClick = (title: string) => {
  if (title === 'Rings') {
    router.push('/Ringsection');
  }
  else if (title === 'Necklaces & Pendants') {
    router.push('/Ringsection');
  }
  else if (title === 'Earrings') {
    router.push('/Ringsection');
  }
  else if (title === 'Bangles'){
    router.push('/Ringsection')
  }
  else if (title === 'Engagement Rings'){
    router.push('/Ringsection')
  }
   else if (title === 'Bracelets'){
    router.push('/Ringsection')
  }
 
};

  return (
    <div className="py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6" style={{ backgroundColor: '#FAF6EF' }}>
      <div className="max-w-7xl mx-auto w-full">
        {/* container width full */}
        <div className="w-full">
          {/* Header with enhanced golden lines - CHANGED: Reduced margins */}
          <div className="text-center mb-4 sm:mb-6 md:mb-8 pb-2 sm:pb-3 md:pb-4">
            <div className="relative flex items-center justify-center mb-1 sm:mb-2">
              {/* CHANGED: Golden lines now extend to full available width */}
              <div className="flex-1 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 hidden sm:block rounded-full"></div>
              
              {/* CHANGED: Minimal margins and padding for maximum golden line width */}
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl font-serif text-gray-900 italic mx-1 sm:mx-2 md:mx-3 min-w-max px-1">   
                Shop By Category
              </h2>

              {/* CHANGED: Golden lines now extend to full available width */}
              <div className="flex-1 h-0.5 bg-gradient-to-l from-amber-400 to-amber-600 hidden sm:block rounded-full"></div>
            </div>
            
            {/* CHANGED: Further increased width of mobile golden line */}
            <div className="sm:hidden flex justify-center mb-1">
              <div className="w-48 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"></div>
            </div>
            
            {/* CHANGED: Reduced margin by removing mb-2 class */}
            <p className="text-gray-600 text-sm sm:text-base md:text-lg tracking-wide max-w-xs sm:max-w-sm md:max-w-xl lg:max-w-2xl mx-auto leading-relaxed px-2 sm:px-4">
              Brilliant design and unparalleled craftsmanship. 
            </p>
          </div>

          {/* CHANGED: Increased gap between images from 4px to 8px */}
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-18 md:gap-8 lg:gap-10 xl:gap-39 justify-items-center">
            {categories.map((category, index) => (
              <CategoryCard 
                key={index} 
                image={category.image} 
                title={category.title}
                onClick={() => handleCategoryClick(category.title)} // Added onClick
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopByCategory;