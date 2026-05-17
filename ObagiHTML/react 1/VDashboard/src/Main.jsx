import React from 'react';

const Main = ({ title }) => {
  return (
    <div className="flex-1 p-10 bg-[#f8f9fc] min-h-screen flex items-center justify-center">
      <h1 className="text-6xl font-bold text-gray-800 uppercase">{title}</h1>
    </div>
  );
};

export default Main;