import React from 'react';
import { Link } from 'react-router-dom';

// Shown for unknown URLs and unknown recipe ids, instead of a blank page.
const NotFound = () => (
  <div className='container page text-center'>
    <h1 className='page-title'>Page not found</h1>
    <p className='mb-4'>This page isn't part of the demo.</p>
    <Link to='/' className='btn-brand'>Back to home</Link>
  </div>
);

export default NotFound;
