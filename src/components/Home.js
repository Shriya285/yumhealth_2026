import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import recipes from '../data/recipes';
import RecipeCards from './RecipeCards';
import heroImage from '../assets/img/photos/hero.jpg';
import './Home.css';

// Each tile links to the recipes page with a filter in the URL.
// "count" is worked out from the data, so it can never go out of date.
const tiles = [
  { name: 'Breakfast', query: 'category=Breakfast', match: (r) => r.category === 'Breakfast' },
  { name: 'Soups', query: 'category=Soups', match: (r) => r.category === 'Soups' },
  { name: 'Desserts', query: 'category=Desserts', match: (r) => r.category === 'Desserts' },
  { name: 'High-protein', query: 'tag=High-protein', match: (r) => r.tags.includes('High-protein') },
  { name: 'Vegetarian', query: 'tag=Vegetarian', match: (r) => r.tags.includes('Vegetarian') },
].map((tile) => ({
  ...tile,
  count: recipes.filter(tile.match).length,
  image: recipes.find(tile.match).image,
}));
// Pick pictures that do not repeat across the tiles
tiles[3].image = recipes.find((r) => r.id === '10').image;
tiles[4].image = recipes.find((r) => r.id === '12').image;

const featured = ['10', '8', '3', '11', '2', '12'].map((id) => recipes.find((r) => r.id === id));

const steps = [
  { title: 'Find a recipe', text: 'Search by name or ingredient, or start from a category.' },
  { title: 'Check what is in it', text: 'See cook time, servings and estimated nutrition before you start.' },
  { title: 'Cook it', text: 'Follow short numbered steps from start to finish.' },
];

export const Home = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault(); // stop the browser reloading the page
    navigate(query.trim() ? `/recipes?q=${encodeURIComponent(query.trim())}` : '/recipes');
  };

  return (
    <>
      <section className='hero' style={{ backgroundImage: `url(${heroImage})` }}>
        <div className='container'>
          <h1>Eat well, without overthinking it</h1>
          <p>Healthy recipes with clear steps, cook times and nutrition for every serving.</p>
          <form className='hero-search' role='search' onSubmit={handleSearch}>
            <input
              type='search'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try "soup" or "salmon"'
              aria-label='Search recipes'
            />
            <button type='submit' className='btn-brand'>Search</button>
          </form>
        </div>
      </section>

      <section className='container home-section'>
        <h2>Browse by category</h2>
        <ul className='category-grid'>
          {tiles.map(({ name, query, count, image }) => (
            <li key={name}>
              <Link to={`/recipes?${query}`} className='category-tile'>
                <img src={image} alt='' />
                <span>
                  <strong>{name}</strong>
                  <small>{count} recipes</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className='container home-section'>
        <div className='section-head'>
          <h2>Featured recipes</h2>
          <Link to='/recipes'>See all {recipes.length} recipes</Link>
        </div>
        <RecipeCards recipes={featured} />
      </section>

      <section className='container home-section'>
        <h2>How it works</h2>
        <ol className='how-grid'>
          {steps.map(({ title, text }) => (
            <li key={title} className='surface'>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};
