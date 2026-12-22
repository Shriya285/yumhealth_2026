import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaRegClock } from 'react-icons/fa';
import './RecipeCards.css';

export const cookLabel = (minutes) => (minutes === 0 ? 'No cook' : `${minutes} min cook`);

const RecipeCards = ({ recipes }) => (
  <ul className='recipe-grid'>
    {recipes.map(({ id, image, title, rating, cookMinutes, nutrition, tags }) => (
      <li key={id}>
        {/* The whole card is one link, so there is nothing small to aim for */}
        <Link to={`/recipe/${id}`} className='recipe-card surface'>
          <img src={image} alt='' loading='lazy' />
          <div className='recipe-card-body'>
            <h3>{title}</h3>
            <p className='recipe-meta'>
              <span><FaStar className='star' aria-label='Rating' /> {rating}</span>
              <span><FaRegClock aria-hidden='true' /> {cookLabel(cookMinutes)}</span>
              <span>{nutrition.calories} kcal</span>
            </p>
            <p className='recipe-tags'>
              {tags.map((tag) => <span key={tag}>{tag}</span>)}
            </p>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

export default RecipeCards;
