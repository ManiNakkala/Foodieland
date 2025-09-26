'use client';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🍳</span>
            <span className="text-2xl font-bold text-gray-900">Foodieland</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-orange-500 font-medium">Home</a>
            <a href="#recipes" className="text-gray-700 hover:text-orange-500 font-medium">Recipes</a>
            <a href="#about" className="text-gray-700 hover:text-orange-500 font-medium">About</a>
            <a href="#categories" className="text-gray-700 hover:text-orange-500 font-medium">Categories</a>
            <a href="#contact" className="text-gray-700 hover:text-orange-500 font-medium">Contact</a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <a href="#" className="block py-2 text-gray-700 hover:text-orange-500">Home</a>
            <a href="#recipes" className="block py-2 text-gray-700 hover:text-orange-500">Recipes</a>
            <a href="#about" className="block py-2 text-gray-700 hover:text-orange-500">Blog</a>
            <a href="#categories" className="block py-2 text-gray-700 hover:text-orange-500">Contact</a>
            <a href="#contact" className="block py-2 text-gray-700 hover:text-orange-500">Categories</a>
          </div>
        )}
      </div>
    </header>
  );
}