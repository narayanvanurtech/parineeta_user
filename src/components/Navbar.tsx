// "use client";
// import React, { useState } from 'react';

// const Navbar = () => {
//   const [activeButton, setActiveButton] = useState<number | null>(null);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const navItems = [
//     { id: 1, name: 'SAREES', href: '#' },
//     { id: 2, name: 'KURTIS', href: '#' },
//     { id: 3, name: 'LEHENGAS', href: '#' },
//     { id: 4, name: 'JEWELLERY', href: '#' },
//     { id: 5, name: 'HANDBAGS', href: '#' },
//     { id: 6, name: 'ZIVA BOUTIQUE', href: '#' },
//   ];

//   const getButtonClass = (itemId: number) => {
//     const baseClass = "px-3 py-1 md:px-4 md:py-1 lg:px-5 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 hover:rounded-none focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm md:text-base h-7 md:h-8 flex items-center justify-center";
    
//     if (activeButton === itemId) {
//       return `${baseClass} bg-amber-200 text-gray-900 rounded-none hover:bg-amber-200`;
//     }
    
//     return `${baseClass} bg-transparent rounded-md`;
//   };

//   const getMobileButtonClass = (itemId: number) => {
//     const baseClass = "w-full text-left px-4 py-2 font-medium text-gray-700 transition-all duration-300 ease-out hover:bg-amber-200 hover:text-gray-900 border-b border-gray-200 h-10 flex items-center";
    
//     if (activeButton === itemId) {
//       return `${baseClass} bg-amber-200 text-gray-900 hover:bg-amber-200`;
//     }
    
//     return `${baseClass} bg-white`;
//   };

//   return (
//     <>
//       <nav className="h-10 md:h-10w-full flex items-center justify-between lg:justify-center px-4 md:px-6 lg:px-8 font-courier bg-white shadow-sm relative">
//         {/* Mobile menu button - visible on mobile/tablet */}
//         <button
//           className="lg:hidden p-1 text-gray-700 hover:bg-amber-200 rounded-md transition-colors"
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//           </svg>
//         </button>

//         {/* Desktop Navigation */}
//         <div className="hidden lg:flex items-center gap-4 xl:gap-7">
//           {navItems.map((item) => (
//             <button
//               key={item.id}
//               onClick={() => setActiveButton(item.id)}
//               className={getButtonClass(item.id)}
//             >
//               {item.name}
//             </button>
//           ))}
//         </div>

//         {/* Spacer for mobile layout balance - no ZIVA text */}
//         <div className="lg:hidden w-8"></div>
//       </nav>

//       {/* Mobile Menu Overlay */}
//       {isMobileMenuOpen && (
//         <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}>
//           <div className="absolute top-0 left-0 w-3/4 max-w-sm h-full bg-white shadow-lg transform transition-transform overflow-y-auto">
//             <div className="p-3 border-b border-gray-200 bg-white sticky top-0">
//               <div className="flex items-center justify-between">
//                 <span className="text-lg font-bold text-gray-800">ZIVA BOUTIQUE</span>
//                 <button
//                   className="p-1 text-gray-700 hover:bg-amber-200 rounded-md transition-colors"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//             <div className="flex flex-col">
//               {navItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => {
//                     setActiveButton(item.id);
//                     setIsMobileMenuOpen(false);
//                   }}
//                   className={getMobileButtonClass(item.id)}
//                 >
//                   {item.name}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Tablet Navigation (hidden on mobile and desktop) */}
//       <div className="hidden md:flex lg:hidden w-full justify-center px-4 py-1 bg-white border-t border-gray-100">
//         <div className="flex items-center gap-3 overflow-x-auto">
//           {navItems.slice(0, 4).map((item) => (
//             <button
//               key={item.id}
//               onClick={() => setActiveButton(item.id)}
//               className={getButtonClass(item.id)}
//             >
//               {item.name}
//             </button>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;