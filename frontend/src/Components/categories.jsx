import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import cardPh from "../imgs/cardPhone.png";
import cardH from "../imgs/cardHead.png";
import cardL from "../imgs/cardLap.png";
import categoriesCss from "./categories.module.css";

const images = {
  Phone: cardPh,
  Laptop: cardL,
  Accessories: cardH,
};

const Categories = () => {
  const [isHovered, setIsHovered] = useState(null);
  const navigate = useNavigate();

  const handleMouseEnter = (category) => {
    setIsHovered(category);
  };

  const handleMouseLeave = () => {
    setIsHovered(null);
  };

  const handleCategoryClick = (category) => {
    navigate(`/productsByCategory/${category}`);
  };

  return (
    <>
      <h1 className={categoriesCss.title}>Categories:</h1>
      <div className={categoriesCss.container}>
        {Object.keys(images).map((category) => (
          <article
            key={category}
            className={`${categoriesCss.article} ${isHovered === category ? categoriesCss.hover : ''}`}
            onMouseEnter={() => handleMouseEnter(category)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleCategoryClick(category)}
          >
            <figure className={categoriesCss.figure}>
              <img src={images[category]} alt={category} className={categoriesCss.img} />
              <h1 className={categoriesCss.h1}>{category}</h1>
            </figure>
          </article>
        ))}
      </div>
    </>
  );
};

export default Categories;
