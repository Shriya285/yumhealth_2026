import React, { useState } from 'react';
import faqs from '../data/faqs';
import heroImage from '../assets/img/faqheader.jpg';
import './Faqs.css';

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const Faqs = () => {
  const [openQuestion, setOpenQuestion] = useState(null); // only one answer open at a time

  const jumpTo = (title) =>
    document.getElementById(slug(title)).scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <header className='faq-hero' style={{ backgroundImage: `url(${heroImage})` }}>
        <h1>FAQs</h1>
        <p>We are here to help</p>
      </header>

      <div className='container page faq-body'>
        <div className='chip-row faq-chips'>
          {faqs.map(({ title }) => (
            <button type='button' className='chip' key={title} onClick={() => jumpTo(title)}>
              {title}
            </button>
          ))}
        </div>

        {faqs.map(({ title, items }) => (
          <section key={title} id={slug(title)} className='faq-group'>
            <h2 className='section-title'>{title}</h2>
            <div className='surface faq-list'>
              {items.map(({ question, answer }) => {
                const isOpen = openQuestion === question;
                const answerId = `answer-${slug(question)}`;
                return (
                  <div className={isOpen ? 'faq-item open' : 'faq-item'} key={question}>
                    <h3>
                      {/* a real button works with the keyboard and screen readers */}
                      <button type='button' aria-expanded={isOpen} aria-controls={answerId}
                        onClick={() => setOpenQuestion(isOpen ? null : question)}>
                        <span>{question}</span>
                        <span className='faq-icon' aria-hidden='true'>+</span>
                      </button>
                    </h3>
                    <div className='faq-answer' id={answerId}>
                      <div>
                        <p>{answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

export default Faqs;
