import React from 'react';
import './Hero.css';

const avatars = [
  { src:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face', cls:'av av--0' },
  { src:'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=200&fit=crop&crop=face', cls:'av av--1' },
  { src:'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&h=200&fit=crop&crop=face', cls:'av av--2' },
  { src:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', cls:'av av--3' },
  { src:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face', cls:'av av--4' },
  { src:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face', cls:'av av--5' },
  { src:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face', cls:'av av--6' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero__squiggle" aria-hidden="true">
        <svg width="54" height="160" viewBox="0 0 54 160" fill="none">
          <path d="M42 12 C8 32 50 64 10 88 C-6 100 26 130 16 152"
            stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        </svg>
      </div>

      <div className="hero__purple" aria-hidden="true"/>

      <div className="hero__body container">
        <h1 className="hero__h1">
          The <span className="hl-thinkers">thinkers</span> and<br/>
          doers were ch<span className="hl-changing">anging</span><br/>
          the <span className="hl-status">status</span> Quo with
        </h1>

        <p className="hero__p">
          We are a team of strategists, designers communicators, researchers. Togeather,<br/>
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        <div className="hero__cluster">
          {avatars.map((a, i) => (
            <div key={i} className={a.cls}>
              <img src={a.src} alt=""/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}