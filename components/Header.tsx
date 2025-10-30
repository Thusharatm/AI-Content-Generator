import React from 'react';

const Header = () => {
  return (
    <header className="py-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
        AI Content Generator
      </h1>
      <p className="text-gray-400 mt-2">Generate tailored social media posts with a single click.</p>
    </header>
  );
};

export default Header;
