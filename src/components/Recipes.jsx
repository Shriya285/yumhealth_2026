import React from 'react';
import { useSearchParams } from 'react-router-dom';
import recipes, { CATEGORIES, TAGS } from '../data/recipes';
import filterRecipes, { SORTS } from '../data/filterRecipes';
import RecipeCards from './RecipeCards';
import './Recipes.css';

const TIMES = [10, 15, 30, 45];

const Recipes = () => {
  // The URL is the only place the filters are stored, so Back, refresh and sharing all work
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const category = params.get('category') || '';
  const tags = params.getAll('tag');
  const time = params.get('time');
  const maxTime = time === null ? null : Number(time);
  const sort = params.get('sort') || 'rating';

  const results = filterRecipes(recipes, { query, category, tags, maxTime, sort });
  const isFiltered = query || category || tags.length > 0 || time !== null;

  // Copy the current parameters, change one, and write them back
  const update = (change) => {
    const next = new URLSearchParams(params);
    change(next);
    setParams(next, { replace: true }); // do not add a history entry per keystroke
  };
  const set = (name, value) => update((next) => (value ? next.set(name, value) : next.delete(name)));
  const toggleTag = (tag) =>
    update((next) => {
      next.delete('tag');
      (tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag])
        .forEach((t) => next.append('tag', t));
    });
  const clearAll = () => setParams({}, { replace: true });

  return (
    <section className='container page'>
      <h1 className='page-title'>Recipes</h1>

      <div className='filters surface'>
        <label>
          <span className='field-label'>Search</span>
          <input type='search' className='field' value={query} placeholder='Name or ingredient'
            onChange={(e) => set('q', e.target.value)} />
        </label>
        <label>
          <span className='field-label'>Max cook time</span>
          <select className='field' value={time ?? ''} onChange={(e) => set('time', e.target.value)}>
            <option value=''>Any time</option>
            <option value='0'>No cook</option>
            {TIMES.map((t) => <option key={t} value={t}>{t} minutes or less</option>)}
          </select>
        </label>
        <label>
          <span className='field-label'>Sort by</span>
          <select className='field' value={sort} onChange={(e) => set('sort', e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>

        <div className='filter-chips'>
          <span className='field-label'>Category</span>
          <div className='chip-row'>
            {['', ...CATEGORIES].map((name) => (
              <button type='button' className='chip' key={name || 'All'}
                aria-pressed={category === name} onClick={() => set('category', name)}>
                {name || 'All'}
              </button>
            ))}
          </div>
        </div>
        <div className='filter-chips'>
          <span className='field-label'>Dietary</span>
          <div className='chip-row'>
            {TAGS.map((tag) => (
              <button type='button' className='chip' key={tag}
                aria-pressed={tags.includes(tag)} onClick={() => toggleTag(tag)}>
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className='results-bar'>
        {/* aria-live makes screen readers announce the new count */}
        <p aria-live='polite'>{results.length} {results.length === 1 ? 'recipe' : 'recipes'}</p>
        {isFiltered && <button type='button' className='chip' onClick={clearAll}>Clear filters</button>}
      </div>

      {results.length > 0 ? (
        <RecipeCards recipes={results} />
      ) : (
        <div className='empty surface'>
          <h2 className='section-title'>Nothing on the menu yet</h2>
          <p>No recipe matches all of those filters. Try a longer cook time or fewer tags.</p>
          <button type='button' className='btn-brand' onClick={clearAll}>Show all recipes</button>
        </div>
      )}
    </section>
  );
};

export default Recipes;
