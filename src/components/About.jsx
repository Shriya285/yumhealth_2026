import React from 'react';
import { Link } from 'react-router-dom';
import photo from '../assets/img/projImg2.jpg';
import recipes from '../data/recipes';
import profiles from '../data/profiles';
import './About.css';

const About = () => (
  <div className='container page'>
    <section className='about-intro'>
      <div>
        <h1 className='page-title'>About YumHealth</h1>
        <p>
          YumHealth is a small recipe site with {recipes.length} healthy-leaning recipes. Each one has
          cook times, servings, dietary tags and estimated nutrition, so you can choose what to cook
          before you start.
        </p>

        <h2 className='section-title'>Why I built it</h2>
        <p>
          I first made YumHealth as a second-year project to learn React. I later reworked it as a
          portfolio piece: clearer layouts, working search and filters, and a version that runs
          without a server.
        </p>
        <p>The recipe ratings and nutrition figures are sample data, not measurements or real reviews.</p>
      </div>
      <img src={photo} alt='Hands serving noodles from a bowl at a dark wooden table' />
    </section>

    <section className='about-section'>
      <h2 className='section-title'>How it works</h2>
      <div className='about-grid'>
        <article className='surface'>
          <h3>React</h3>
          <p>Each page is a React component, and React Router switches between them without reloading.</p>
        </article>
        <article className='surface'>
          <h3>Recipe data</h3>
          <p>All recipes live in one JavaScript file inside the app, so there is no server or database to run.</p>
        </article>
        <article className='surface'>
          <h3>Filters</h3>
          <p>
            Your choices are kept in the page address, so a filtered list can be bookmarked or
            shared. <Link to='/recipes'>Try them</Link>.
          </p>
        </article>
      </div>
    </section>

    <section className='about-section about-author surface'>
      <h2 className='section-title'>Built by Shriya Konduru</h2>
      <div className='about-links'>
        {profiles.map(({ label, url }) => (
          <a key={url} href={url} className='btn-brand' target='_blank' rel='noreferrer'>{label}</a>
        ))}
      </div>
    </section>
  </div>
);

export default About;
