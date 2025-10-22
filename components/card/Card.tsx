import React from 'react';

interface CardProps {
  item: {
    projectImage: string;
    title: string;
    description: string;
    goal: number;
    // categoryId?: number; // if needed later
  };
}

const Card = ({ item }:CardProps) => {
  return (
    <div className="w-[360px] bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={item.projectImage}
        alt={item.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h1 className="text-lg font-semibold text-gray-800 mb-1 truncate">
          {item.title}
        </h1>

        <p className="text-sm text-gray-600 mb-2 line-clamp-3">
          {item.description}
        </p>

        <div className="text-sm text-gray-700 font-medium">
          Goal: ${item.goal.toLocaleString()}
        </div>

        {/* <div className="text-sm text-gray-500">
          Category ID: {item.categoryId}
        </div> */}
      </div>
    </div>
  );
};

export default Card;
