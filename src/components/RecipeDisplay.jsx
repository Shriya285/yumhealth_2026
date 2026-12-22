import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import recipes from '../data/recipes';
import relatedRecipes from '../data/relatedRecipes';
import RecipeCards from './RecipeCards';
import NotFound from './NotFound';
import './RecipeDisplay.css';

const RecipeDisplay = () => {
  const { id } = useParams(); // the ":id" part of /recipe/:id
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) return <NotFound />;

  const { title, description, image, rating, tags, category, servings, prepMinutes, cookMinutes,
    nutrition, ingredients, steps, note } = recipe;

  const facts = [
    ['Prep', `${prepMinutes} min`],
    ['Cook', cookMinutes === 0 ? 'No cook' : `${cookMinutes} min`],
    ['Total', `${prepMinutes + cookMinutes} min`],
    ['Servings', servings],
  ];
  const nutrients = [
    ['Calories', nutrition.calories],
    ['Protein', `${nutrition.protein} g`],
    ['Carbs', `${nutrition.carbs} g`],
    ['Fat', `${nutrition.fat} g`],
  ];

  return (
    // key={id} gives each recipe a fresh page, so ticked ingredients do not carry over
    <article className='container page' key={id}>
      <Link to='/recipes' className='back-link'>← Back to recipes</Link>

      <header className='recipe-hero surface'>
        <img src={image} alt={title} />
        <div className='recipe-hero-text'>
          <p className='recipe-category'>{category}</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <p className='recipe-rating'><FaStar aria-hidden='true' /> {rating} out of 5</p>
          <div className='chip-row'>
            {tags.map((tag) => <span className='chip' key={tag}>{tag}</span>)}
          </div>
        </div>
      </header>

      <dl className='quick-facts surface'>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className='recipe-columns'>
        <div>
          <section className='surface recipe-panel'>
            <h2 className='section-title'>Ingredients</h2>
            <ul className='checklist'>
              {ingredients.map((item) => (
                <li key={item}>
                  <label>
                    <input type='checkbox' />
                    <span>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className='surface recipe-panel'>
            <h2 className='section-title'>Nutrition</h2>
            <p className='muted'>Estimated, per serving</p>
            <dl className='nutrition'>
              {nutrients.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section className='surface recipe-panel'>
          <h2 className='section-title'>Directions</h2>
          <ol className='steps'>
            {steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p className='recipe-tip'><strong>Tip:</strong> {note}</p>
        </section>
      </div>

      <section className='more-recipes'>
        <h2 className='section-title'>More like this</h2>
        <RecipeCards recipes={relatedRecipes(recipe, recipes)} />
      </section>
    </article>
  );
};

export default RecipeDisplay;
