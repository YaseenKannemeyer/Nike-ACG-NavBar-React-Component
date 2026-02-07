'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

export default function AnimatedSearch() {
    const [isLarge, setIsLarge] = useState(false);

    // Detect screen size
    useEffect(() => {
        const handleResize = () => {
            setIsLarge(window.innerWidth >= 1024);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Handler to trigger overlay (for future implementation)
    const handleSearchClick = () => {
        if (isLarge) {
            console.log('Large screen search clicked -> trigger overlay here');
            // future logic for large overlay
        } else {
            console.log('Small screen search clicked -> trigger overlay here');
            // future logic for small overlay
        }
    };

    return (
        <div className="flex items-center">
            {/* Small screen search icon */}
            {!isLarge && (
                <button
                    onClick={handleSearchClick}
                    className="rounded-full p-1 hover:bg-gray-200 transition-colors duration-200 "
                    aria-label="Open Search"
                    
                    
                >
                    <Search  />
                </button>
            )}

            {/* Large screen input + icon */}
 
{isLarge && (
  <button
    onClick={handleSearchClick}
    className="group flex items-center relative h-8 w-40 rounded-full bg-gray-300 hover:bg-gray-300 transition-colors duration-200 focus:outline-none"
    aria-label="Open Search"
  >
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-300 group-hover:bg-gray-400 transition-colors duration-200">
  <Search className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors duration-200" />
</div>

    <span className="ml-2 text-gray-500 group-hover:text-gray-700 transition-colors duration-200">
      Search
    </span>
  </button>
)}




        </div>
    );
}
