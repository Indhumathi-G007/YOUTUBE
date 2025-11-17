// src/components/Categories.jsx

import React from 'react';
import './Categories.css'; // Don't forget to create this CSS file

// List of common YouTube categories/filters
const categories = [
    "All",
    "Music",
    "Mixes",
    "News",
    "Gaming",
    "Live",
    "Podcasts",
    "Comedy",
    "Science",
    "Technology",
    "Recently Uploaded",
    "Watched",
];

const Categories = () => {
    return (
        <div className="categories-bar">
            {categories.map((category, index) => (
                <button 
                    key={index} 
                    className={`category-button ${index === 0 ? 'active' : ''}`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default Categories;