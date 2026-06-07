import React, { useState } from 'react';
import './Testimonial.css';

const reviews = [
  'Elementum  delivered the site with in the timeline as they requested. Inthe end, the client found a 50% increase in traffic within in days since its launch. They also had an impressive ability to use technologies that the company hasnt used, which have also proved to be easy to use and reliable.',
  'Working with Elementum has been a game-changer for us. Their strategic approach, combined with creative execution, delivered results beyond what we expected. Truly a partner that pushes progress.',
];

const leftAvatars = [
  { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face' },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face' },
  { src: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=120&h=120&fit=crop&crop=face' },
];

const rightAvatars = [
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=face' },
  { src: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=120&h=120&fit=crop&crop=face' },
  { src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face' },
];

export default function Testimonial() {
  const [active, setActive] = useState(0);

  return (
    <section className="testi" id="testimonial">
      <div className="container">

        <h2 className="testi__h2">
          What our customer<br />
          says <span className="testi__aboutus">About Us</span>
        </h2>

        <div className="testi__row">

          <div className="testi__avatars">
            {leftAvatars.map((a, i) => (
              <div key={i} className="testi__av">
                <img src={a.src} alt={`Client ${i + 1}`} />
              </div>
            ))}
          </div>

          <div className="testi__card">
            <span className="testi__bigq testi__bigq--open">"</span>
            <p className="testi__text" key={active}>{reviews[active]}</p>
            <span className="testi__bigq testi__bigq--close">"</span>
          </div>

          <div className="testi__avatars">
            {rightAvatars.map((a, i) => (
              <div key={i} className="testi__av">
                <img src={a.src} alt={`Client ${i + 4}`} />
              </div>
            ))}
          </div>

        </div>

        <div className="testi__dots">
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`testi__dot${active === i ? ' testi__dot--on' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}